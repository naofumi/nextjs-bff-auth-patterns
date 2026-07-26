require "test_helper"

class UserTest < ActiveSupport::TestCase
  test "authenticates fixture users with the fixture password" do
    assert users(:sazae).authenticate("password")
    assert users(:tarao).authenticate("password")
  end

  test "rejects an incorrect password" do
    assert_not users(:sazae).authenticate("incorrect")
  end
end
