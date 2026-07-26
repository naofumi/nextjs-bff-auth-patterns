module Authenticatable
  extend ActiveSupport::Concern

  included do
    helper_method :current_user
  end

  private

    def current_user
      return @current_user if defined?(@current_user)

      @current_user = current_user_from_token || User.find_by(id: session[:user_id])
    end

    def authenticate_user!
      return if current_user

      respond_to do |format|
        format.html { redirect_to new_session_path, notice: "You need to sign in or sign up before continuing." }
        format.json { render json: [], status: :unauthorized }
      end
    end

    concerning :AuthTokenable do
      included do
        skip_forgery_protection if: :authenticated_by_token?
      end

      def current_user_from_token
        return nil unless current_token.present?

        AuthTokenSession.find_by_auth_token(current_token)&.user
      end

      def authenticated_by_token?
        current_user_from_token.present?
      end

      def current_token
        authorization_header&.match(/\ABearer (.+)\z/)&.[](1)
      end

      def authorization_header
        request.headers["Authorization"]
      end
    end
end
