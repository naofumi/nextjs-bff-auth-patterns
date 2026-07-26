class CreateAuthTokenSessions < ActiveRecord::Migration[8.1]
  def change
    create_table :auth_token_sessions do |t|
      t.string :token_digest
      t.references :user, null: false, foreign_key: true

      t.timestamps
      t.index :token_digest, unique: true
    end
  end
end
