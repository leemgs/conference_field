/* 간단한 접속 코드 게이트 (정적 사이트용).
 * 주의: 클라이언트 측 제한이며 해시가 노출되므로 민감정보 보호 용도가 아닙니다.
 * 설정: docs/config/access.json 의 digests (SHA-256 hex) */
(function () {
  "use strict";
  var KEY = "site_access_ok";
  var root = document.documentElement;

  function granted() {
    try { return sessionStorage.getItem(KEY) === "1"; } catch (e) { return false; }
  }
  if (!granted()) root.setAttribute("data-locked", "1");

  async function sha256(text) {
    var buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.prototype.map.call(new Uint8Array(buf), function (b) {
      return b.toString(16).padStart(2, "0");
    }).join("");
  }

  async function loadDigests() {
    var res = await fetch("config/access.json", { cache: "no-store" });
    if (!res.ok) throw new Error("access.json " + res.status);
    var cfg = await res.json();
    var list = cfg.digests || (cfg.digest ? [cfg.digest] : []);
    return list.map(function (s) { return String(s).toLowerCase(); });
  }

  async function unlock(code) {
    try {
      var digests = await loadDigests();
      var h = await sha256(String(code || "").trim());
      if (digests.indexOf(h) === -1) return false;
      try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
      root.removeAttribute("data-locked");
      var ov = document.getElementById("access-gate");
      if (ov) ov.remove();
      return true;
    } catch (e) {
      return false;
    }
  }

  function initAuth() {
    if (granted()) return;
    var ov = document.createElement("div");
    ov.id = "access-gate";
    ov.innerHTML =
      '<form class="gate-box" autocomplete="off">' +
      '<h2>🔒 초대된 사용자 전용</h2>' +
      '<p>접속 코드를 입력하세요.</p>' +
      '<input type="password" name="code" placeholder="접속 코드" aria-label="접속 코드" autofocus required />' +
      '<button type="submit">입장</button>' +
      '<p class="gate-err" role="alert" hidden>접속 코드가 올바르지 않습니다.</p>' +
      '</form>';
    document.body.appendChild(ov);
    var form = ov.querySelector("form"), err = ov.querySelector(".gate-err");
    form.addEventListener("submit", async function (ev) {
      ev.preventDefault();
      err.hidden = true;
      var ok = await unlock(form.code.value);
      if (!ok) { err.hidden = false; form.code.select(); }
    });
    form.code.focus();
  }

  window.unlock = unlock;
  window.initAuth = initAuth;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initAuth);
  else initAuth();
})();
