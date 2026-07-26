class SessionsController < ApplicationController
  # GET /session/new
  def new
  end

  # POST /session or /session.json
  def create
    user = User.find_by(email: params[:email])&.authenticate(params[:password])

    respond_to do |format|
      if user
        session.destroy
        session[:user_id] = user.id
        format.html { redirect_to root_path, notice: "Session was successfully created." }
        format.json { head :created }
      else
        @errors = ["Emailもしくはpasswordが正しくありません"]
        format.html { render :new, status: :unprocessable_content }
        format.json { render json: [], status: :unprocessable_content }
      end
    end
  end

  # DELETE /session or /session.json
  def destroy
    session.destroy

    respond_to do |format|
      format.html { redirect_to root_path, notice: "Session was successfully destroyed.", status: :see_other }
      format.json { head :no_content }
    end
  end
end
