class User < ApplicationRecord
  has_secure_password

  has_many :auth_token_sessions, dependent: :destroy
end
