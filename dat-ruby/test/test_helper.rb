# frozen_string_literal: true

$LOAD_PATH.unshift File.expand_path('../lib', __dir__)
require 'saro-dat'

require 'minitest/autorun'

module CmsHttpStub
  Response = Struct.new(:code, :body)

  def with_http_start(replacement)
    singleton = Net::HTTP.singleton_class
    original = Net::HTTP.method(:start)
    singleton.send(:define_method, :start, &replacement)
    yield
  ensure
    singleton.send(:define_method, :start, original)
  end
end
