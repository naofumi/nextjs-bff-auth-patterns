require "test_helper"

class AuthTokenSessionTest < ActiveSupport::TestCase
  test "generated tokens expire after the token TTL" do
    token = users(:sazae).auth_token_sessions.generate!
    auth_token_session = AuthTokenSession.find_by_auth_token(token)

    assert_in_delta AuthTokenSession::TOKEN_TTL.from_now, auth_token_session.expires_at, 1.second
  end

  test "does not find an expired token" do
    auth_token_sessions(:one).update!(expires_at: 1.second.ago)

    assert_nil AuthTokenSession.find_by_auth_token("token-one")
  end

  test "finds an unexpired token" do
    assert_equal auth_token_sessions(:one), AuthTokenSession.find_by_auth_token("token-one")
  end
end
