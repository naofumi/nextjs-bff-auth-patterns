class DeleteAuthTokenDigestFromUsers < ActiveRecord::Migration[8.1]
  def up
    remove_column :users, :auth_token_digest

    remove_foreign_key "auth_token_sessions", "users"
  end

  def down
    add_column :users, :auth_token_digest, :string

    add_foreign_key "auth_token_sessions", "users"
  end
end
