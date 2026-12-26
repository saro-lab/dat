require_relative 'test_helper'

class TestManagerRotation < Minitest::Test
  KEYS = '.HMAC-SHA256-MFS.IV-AES128-GCM.AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8.8PHy8_T19vf4-fr7_P3-_w'
  CERT = 'ab.0.4102444800.4102444800' + KEYS
  TOKEN = '5900713820.ab.7Y-J66y4AA.f6G2IaW4hEKFhFB7Zcm8Hyn-yRo_ZYszYxgItsb6eQ.L7BNoXPZUitgHGT7hOsyjRQEQPJNJod0lBMBTjhipig'

  def test_python_480_token
    manager = Saro::Dat::DatManager.new
    manager.imports(CERT)
    payload = manager.parse(TOKEN)
    assert_equal "평문\x00", payload.plain
    assert_equal "\x00\xff\x80".b, payload.secure_bytes
    error = assert_raises(Saro::Dat::Error) { manager.parse(TOKEN.sub('.ab.', '.AB.')) }
    assert_equal Saro::Dat::ErrorCode::SIG_MISMATCH, error.code
  end

  def test_manager_rotation
    manager = Saro::Dat::DatManager.new
    assert_equal 1, manager.imports(CERT)
    active = 'bb.0.4202444800.600' + KEYS
    future = 'cc.4302444800.1000.600' + KEYS
    expired = 'dd.0.1.1' + KEYS
    same_cid = 'ab.0.4502444800.60' + KEYS
    assert_equal 3, manager.imports([future, expired, same_cid, active].join("\r\n"))
    expected = [CERT, active, future].join("\n")
    [
      [same_cid + "\n" + CERT, Saro::Dat::ErrorCode::CERT_DUPLICATE_CID],
      [same_cid + "\ninvalid", Saro::Dat::ErrorCode::CERT_MALFORMED]
    ].each do |batch, code|
      error = assert_raises(Saro::Dat::Error) { manager.imports(batch, clear: true) }
      assert_equal code, error.code
      assert_equal expected, manager.exports
      assert_equal "평문\x00", manager.parse(TOKEN).plain
      assert_equal ['bb', '', ''], manager.issue('', '').split('.')[1, 3]
    end

    assert_equal 1, manager.imports(active, clear: true)
    assert_equal active, manager.exports
    error = assert_raises(Saro::Dat::Error) { manager.parse(TOKEN) }
    assert_equal Saro::Dat::ErrorCode::CERT_NOT_FOUND, error.code
    assert_equal 0, manager.imports(" \n", clear: true)
    assert_equal 0, manager.import_certificates([], clear: true)
    assert_equal active, manager.exports
  end
end
