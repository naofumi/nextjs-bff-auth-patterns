class SessionsController < ApplicationController
  # GET /session/new
  def new
  end

  # POST /session or /session.json
  def create
    user = User.find_by(email: params[:email])&.authenticate(params[:password])

    respond_to do |format|
      if user
        puts "----------------"
        puts "hurray"
        puts "----------------"
        reset_session
        session[:user_id] = user.id
        format.html { redirect_to root_path, notice: "Session was successfully created." }
        format.json { head :created }
      else
        puts "----------------"
        puts "failed"
        puts "----------------"
        @errors = ["Emailもしくはpasswordが正しくありません"]
        format.html { render :new, status: :unprocessable_content }
        format.json { render json: { error: "Invalid email or password" }, status: :unprocessable_content }
      end
    end
  end

  # DELETE /session or /session.json
  def destroy
    reset_session

    respond_to do |format|
      format.html { redirect_to root_path, notice: "Session was successfully destroyed.", status: :see_other }
      format.json { head :no_content }
    end
  end
end
