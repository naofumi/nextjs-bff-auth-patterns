# config/initializers/cors.rb

Rails.application.config.middleware.insert_before 0, Rack::Cors do
  allow do
    origins Rails.configuration.x.client_fetch.fetch(:frontend_origin)
    resource '*', headers: :any, methods: [:get, :post, :patch, :put, :delete, :options],
             credentials: true
  end
end
