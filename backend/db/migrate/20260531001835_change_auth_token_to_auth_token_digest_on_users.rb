class ChangeAuthTokenToAuthTokenDigestOnUsers < ActiveRecord::Migration[8.1]
  def change
    rename_column :users, :auth_token, :auth_token_digest
  end
end
