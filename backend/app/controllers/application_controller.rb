class ApplicationController < ActionController::Base
  include Authenticatable
  before_action :delay_response
  before_action :log_request_info

  # Only allow modern browsers supporting webp images, web push, badges, import maps, CSS nesting, and CSS :has.
  allow_browser versions: :modern

  # Changes to the importmap will invalidate the etag for HTML responses
  stale_when_importmap_changes

  private

    def delay_response
      sleep 0.3
    end

    def log_request_info
      Rails.logger.info "-----------------------"
      Rails.logger.info "Authorization: #{authorization_header}"
      Rails.logger.info "Cookies: #{cookies.to_h}"
      Rails.logger.info "-----------------------"
    end
end
