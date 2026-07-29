class AuthTokensController < ApplicationController
  skip_forgery_protection only: %i[ create destroy ]

  def create
    user = User.find_by(email: authentication_params[:email])&.authenticate(authentication_params[:password])
    if user
      render json: { auth_token: user.auth_token_sessions.generate! }
    else
      render json: { error: "Invalid email or password" }, status: :unprocessable_content
    end
  end

  def destroy
    AuthTokenSession.destroy_by_token!(current_token)
  end

  private

    def authentication_params
      params.expect(user: [ :email, :password ])
    end
end
