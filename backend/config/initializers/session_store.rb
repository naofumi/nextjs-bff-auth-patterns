Rails.application.config.session_store(
  :active_record_store,
  key: "_rails_session",
  domain: Rails.configuration.x.client_fetch.fetch(:cookie_domain, :all),
  same_site: :lax,
  secure: Rails.configuration.x.client_fetch.fetch(:cookie_secure, Rails.env.production?),
  httponly: true
)
