require "test_helper"

class ReactAuthenticationTest < ActionDispatch::IntegrationTest
  test "redirects unauthenticated users to sign in" do
    get react_app_url

    assert_redirected_to new_session_url
  end
end

class ReactControllerTest < ActionDispatch::IntegrationTest
  setup do
    sign_in users(:sazae)
  end

  test "serves the React shell at the entry route" do
    get react_app_url

    assert_response :success
    assert_select "#react-root"
    assert_select "script[src*='react']"
  end

  test "serves the React shell for a client-side route" do
    get "/react/posts/1"

    assert_response :success
    assert_select "#react-root"
  end
end
