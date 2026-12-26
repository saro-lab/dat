import json
from pathlib import Path
from unittest.mock import patch

from saro_dat import DatCmsManager, error


def test_cms_retries_failed_batch_from_last_committed_version():
    fixture = Path(__file__).parent / "fixtures" / "cms_v1_state_transitions.json"
    certs = json.loads(fixture.read_text())["certificates"]
    original = certs["hmac0"]["wire_ascii"]
    update = certs["hmacA"]["wire_ascii"]

    with patch("urllib.request.build_opener") as build_opener:
        open_request = build_opener.return_value.open
        response = open_request.return_value.__enter__.return_value
        response.status = 200
        response.read.side_effect = [
            f"41\n{original}".encode("ascii"),
            f"42\n{update}\ninvalid".encode("ascii"),
            f"42\n{update}".encode("ascii"),
        ]
        manager = (
            DatCmsManager.builder()
            .uri("http://fixture.invalid")
            .interval_off()
            .token("test-token")
            .build()
        )
        try:
            assert manager.last_error() is None
            token = manager.issue("유니코드", "🔐")
            manager.sync()
            assert manager.last_error().code == error.CMS_IMPORT_FAILED
            assert manager.get_manager().exports() == original
            manager.sync()
            assert manager.last_error() is None
            assert manager.get_manager().exports() == original + "\n" + update
            payload = manager.parse(token)
            assert (payload.plain, payload.secure) == ("유니코드", "🔐")
        finally:
            manager.stop()

        requests = [call.args[0] for call in open_request.call_args_list]
        assert [request.full_url for request in requests] == [
            f"http://fixture.invalid/v1/certs?version={v}" for v in (0, 41, 41)
        ]
        assert all(request.get_header("Authorization") == "test-token" for request in requests)
