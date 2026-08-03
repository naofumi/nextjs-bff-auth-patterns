class FixturesController < ApplicationController
  before_action :authenticate_user!

  def create
    system "bin/rails db:fixtures:load RAILS_ENV=#{Rails.env}"

    redirect_back_or_to root_path
  end
end
