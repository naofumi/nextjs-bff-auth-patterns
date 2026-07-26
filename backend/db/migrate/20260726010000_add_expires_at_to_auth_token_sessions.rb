class AddExpiresAtToAuthTokenSessions < ActiveRecord::Migration[8.1]
  def change
    add_column :auth_token_sessions, :expires_at, :datetime
    add_index :auth_token_sessions, :expires_at
  end
end
