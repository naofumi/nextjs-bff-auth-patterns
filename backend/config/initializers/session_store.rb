# We use :active_record_store instead of the default cookie store.
#
# The default cookie store will store session data inside the session cookie and will mutate it frequently.
# However, Next.js App Router does not allow cookie mutation during rendering,
# and this makes it difficult to reliably relay the Rails session to the browser.
#
# On the other hand, :active_record_store will only store an opaque token inside the session cookie,
# and this will only be mutated during login and logout.
# This is therefore better suited for relaying the Rails session to the browser.
Rails.application.config.session_store(
  :active_record_store,
  key: "_rails_session",
  domain: Rails.configuration.x.client_fetch.fetch(:cookie_domain, :all),
  same_site: :lax,
  secure: Rails.configuration.x.client_fetch.fetch(:cookie_secure, Rails.env.production?),
  httponly: true
)
