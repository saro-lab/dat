require 'json'
require_relative 'test_helper'

class TestCmsManager < Minitest::Test
  include CmsHttpStub

  def test_builder_uses_constructor_defaults_for_omitted_timeouts
    options = []
    http = Object.new
    http.define_singleton_method(:request) { |_| Response.new('200', '1') }
    with_http_start(->(*, **kwargs, &block) { options << kwargs; block.call(http) }) do
      [
        Saro::Dat::DatCmsManager.builder,
        Saro::Dat::DatCmsManager.builder.connect_timeout_seconds(2),
        Saro::Dat::DatCmsManager.builder.sync_timeout_seconds(7),
        Saro::Dat::DatCmsManager.builder.connect_timeout_seconds(0).sync_timeout_seconds(0)
      ].each do |builder|
        manager = builder.uri('http://fixture.invalid').interval_off.build
        assert_nil manager.last_error
      ensure
        manager&.stop
      end
    end
    assert_equal [[5, 15], [2, 15], [5, 7], [nil, nil]], options.map { |o| o.values_at(:open_timeout, :read_timeout) }
  end

  def test_cms_retries_failed_batch_from_last_committed_version
    fixture = File.expand_path('fixtures/cms_v1_state_transitions.json', __dir__)
    certs = JSON.parse(File.read(fixture)).fetch('certificates')
    original = certs.fetch('hmac0').fetch('wire_ascii')
    update = certs.fetch('hmacA').fetch('wire_ascii')
    bodies = ["41\n#{original}", "42\n#{update}\ninvalid", "42\n#{update}"]
    requests = []
    http = Object.new
    http.define_singleton_method(:request) do |request|
      requests << request
      Response.new('200', bodies.shift)
    end

    with_http_start(->(*, &block) { block.call(http) }) do
      manager = Saro::Dat::DatCmsManager.builder
        .uri('http://fixture.invalid')
        .interval_off
        .connect_timeout_seconds(5)
        .sync_timeout_seconds(15)
        .token('test-token')
        .build

      assert_nil manager.last_error
      token = manager.issue('유니코드', '🔐')
      manager.sync
      assert_equal Saro::Dat::ErrorCode::CMS_IMPORT_FAILED, manager.last_error.code
      assert_equal 41, manager.version
      assert_equal original, manager.get_manager.exports
      manager.sync
      assert_nil manager.last_error
      assert_equal 42, manager.version
      assert_equal [original, update].join("\n"), manager.get_manager.exports
      payload = manager.parse(token)
      assert_equal '유니코드', payload.plain
      assert_equal '🔐', payload.secure
    ensure
      manager&.stop
    end

    assert_equal [0, 41, 41].map { |v| "/v1/certs?version=#{v}" }, requests.map(&:path)
    assert requests.all? { |request| request['Authorization'] == 'test-token' }
  end
end
