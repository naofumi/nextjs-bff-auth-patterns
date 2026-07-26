class AuthTokenSession < ApplicationRecord
  TOKEN_TTL = 30.days

  belongs_to :user

  class << self
    def generate!
      token = SecureRandom.uuid
      create!(
        token_digest: Digest::SHA256.hexdigest(token),
        expires_at: TOKEN_TTL.from_now
      )
      token
    end

    def destroy_by_token!(token)
      token_digest = Digest::SHA256.hexdigest(token)
      auth_token_session = AuthTokenSession.find_by!(token_digest: token_digest)
      auth_token_session.destroy!
    end

    def find_by_auth_token(token)
      token_digest = Digest::SHA256.hexdigest(token)
      where(expires_at: Time.current..).find_by(token_digest: token_digest)
    end
  end
end
