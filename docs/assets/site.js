/* 간단한 접속 코드 게이트 (정적 사이트용).
 * 주의: 클라이언트 측 제한이며 해시가 노출되므로 민감정보 보호 용도가 아닙니다.
 * 설정: docs/config/access.json 의 digests (SHA-256 hex)
 *
 * 허용 상태는 일치한 digest 를 localStorage 의 공통 키(leemgs_pages_access_v1)에
 * 저장합니다. leemgs.github.io 의 다른 프로젝트 사이트와 같은 origin 을 쓰므로
 * 한 사이트에서 한 번 입력하면 브라우저를 닫았다 열거나 다른 프로젝트로 옮겨도
 * 다시 입력하지 않아도 됩니다. access.json 에서 해당 digest 가 빠지면 자동 무효화됩니다. */
(function () {
  "use strict";
  var KEY = "site_access_ok";                    // 레거시(같은 탭 유지용)
  var SHARED_KEY = "leemgs_pages_access_v1";     // leemgs.github.io 공통 허용 키(localStorage)
  var root = document.documentElement;
  var digests = null;

  function readShared() {
    try { var v = localStorage.getItem(SHARED_KEY); if (v) return String(v).toLowerCase(); } catch (e) {}
    try { var s = sessionStorage.getItem(SHARED_KEY); if (s) return String(s).toLowerCase(); } catch (e) {}
    return "";
  }
  function writeShared(digest) {
    var d = String(digest || "").toLowerCase();
    try { localStorage.setItem(SHARED_KEY, d); } catch (e) {}
    try { sessionStorage.setItem(SHARED_KEY, d); } catch (e) {}
  }

  function granted() {
    var saved = readShared();
    return !!digests && !!saved && digests.indexOf(saved) !== -1;
  }

  /* 공통 키가 없으면 내용을 바로 숨긴다. 공통 키가 있으면 digest 로 검증한 뒤 결정. */
  if (!readShared()) root.setAttribute("data-locked", "1");

  async function sha256(text) {
    var buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.prototype.map.call(new Uint8Array(buf), function (b) {
      return b.toString(16).padStart(2, "0");
    }).join("");
  }

  async function loadDigests() {
    if (digests) return digests;
    var res = await fetch("config/access.json", { cache: "no-store" });
    if (!res.ok) throw new Error("access.json " + res.status);
    var cfg = await res.json();
    var list = cfg.digests || (cfg.digest ? [cfg.digest] : []);
    digests = list.map(function (s) { return String(s).toLowerCase(); });
    return digests;
  }

  async function unlock(code) {
    try {
      var list = await loadDigests();
      var h = await sha256(String(code || "").trim());
      if (list.indexOf(h) === -1) return false;
      writeShared(h);
      try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
      root.removeAttribute("data-locked");
      var ov = document.getElementById("access-gate");
      if (ov) ov.remove();
      return true;
    } catch (e) {
      return false;
    }
  }

  function showGate() {
    if (document.getElementById("access-gate")) return;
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

  function initAuth() {
    var start = function () {
      loadDigests().then(function () {
        if (granted()) {
          root.removeAttribute("data-locked");
          var old = document.getElementById("access-gate");
          if (old) old.remove();
          return;
        }
        root.setAttribute("data-locked", "1");
        showGate();
      }).catch(function () {
        // 설정을 못 읽으면 열지 않는다(fail-closed)
        root.setAttribute("data-locked", "1");
        showGate();
      });
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
  }

  window.unlock = unlock;
  window.initAuth = initAuth;
  initAuth();
})();
