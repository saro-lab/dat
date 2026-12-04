# frozen_string_literal: true

require_relative './test_helper'

class TestSignature < Minitest::Test
  def generate_base62(length)
    characters = ('a'..'z').to_a + ('A'..'Z').to_a + ('0'..'9').to_a
    Array.new(length) { characters.sample }.join
  end

  def algorithm_test(algorithm)
    gen_key = Saro::Dat::DatSignature.generate(algorithm)

    export_key_pair = gen_key.exports(false)
    export_key_verifying = gen_key.exports(gen_key.support_verify_only)

    copy_export_key_pair = Saro::Dat::DatSignature.imports(algorithm, export_key_pair)
    copy_export_key_verifying = Saro::Dat::DatSignature.imports(algorithm, export_key_verifying)

    original_text = ">!#2 유니코드" + generate_base62(80)
    sign1 = gen_key.sign(original_text)
    sign2 = copy_export_key_pair.sign(original_text)

    assert gen_key.verify(original_text, sign1)
    assert copy_export_key_pair.verify(original_text, sign2)
    assert copy_export_key_verifying.verify(original_text, sign1)
    assert !copy_export_key_verifying.verify("".b, sign1)

    if algorithm.start_with?("ML-DSA-")
      assert_equal 32, Saro::Dat::Util.decode_base64_url(export_key_pair).bytesize
      assert_equal export_key_verifying, copy_export_key_verifying.exports(false)
      refute copy_export_key_verifying.signable
      error = assert_raises(Saro::Dat::Error) { copy_export_key_verifying.verify(original_text, sign1[0...-1]) }
      assert_equal Saro::Dat::ErrorCode::SIG_MALFORMED, error.code
      refute copy_export_key_verifying.verify(original_text + "x", sign1)
    end
  end

  def test_signature
    Saro::Dat::DatSignatureAlgorithm.all.each do |algorithm|
      10.times do
        algorithm_test(algorithm)
      end
    end
  end
end
