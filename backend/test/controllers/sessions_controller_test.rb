require "test_helper"

class SessionsControllerTest < ActionDispatch::IntegrationTest
  setup do
    @user = users(:sazae)
  end

  test "should get new" do
    get new_session_url
    assert_response :success
  end

  test "should create session with valid credentials" do
    post session_url, params: { email: @user.email, password: "password" }

    assert_redirected_to root_url
  end

  test "should reject invalid credentials" do
    post session_url, params: { email: @user.email, password: "incorrect" }

    assert_response :unprocessable_content
  end

  test "should destroy session" do
    post session_url, params: { email: @user.email, password: "password" }
    delete session_url

    assert_redirected_to root_url
  end
end
