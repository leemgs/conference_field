import json
import tempfile
import unittest
from datetime import date
from pathlib import Path
from unittest.mock import patch

from scripts import build_data


class BuildDataTests(unittest.TestCase):
    def test_missing_or_empty_feed_leaves_existing_data_intact(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            output = root / "conferences.json"
            output.write_text('{"sentinel": true}')
            with patch.object(build_data, "OUT_PATH", output):
                for source in (root / "missing", root):
                    with self.assertRaises(ValueError):
                        build_data.build(source)
                    self.assertEqual(json.loads(output.read_text()), {"sentinel": True})

    def test_expired_manual_override_does_not_replace_future_estimate(self):
        row = {"id": "iclr", "deadlines": [{"status": "estimated", "date": "2027-09-25"}]}
        result = build_data.apply_override(row, date(2026, 12, 28))
        self.assertEqual(result["deadlines"][0]["date"], "2027-09-25")

    def test_current_override_when_no_confirmed_deadline(self):
        row = {"id": "iclr", "note": "unknown", "deadlines": []}
        result = build_data.apply_override(row, date(2026, 8, 1))
        self.assertEqual(result["deadlines"][0]["date"], "2026-09-19")
        self.assertNotIn("note", result)

    def test_current_confirmed_deadline_wins_over_manual_override(self):
        row = {"id": "iclr", "deadlines": [{"status": "confirmed", "date": "2026-10-01"}]}
        self.assertEqual(build_data.apply_override(row, date(2026, 8, 1))["deadlines"][0]["date"], "2026-10-01")

    def test_valid_source_parses(self):
        with tempfile.TemporaryDirectory() as directory:
            sub = Path(directory) / "ai"
            sub.mkdir()
            (sub / "conference.yml").write_text("- title: Example\n  confs: []\n")
            self.assertIn("EXAMPLE", build_data.load_ccfddl(Path(directory)))


if __name__ == "__main__":
    unittest.main()
