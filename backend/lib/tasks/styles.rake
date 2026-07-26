require "fileutils"

namespace :styles do
  desc "Copy frontend styles into Rails assets"
  task copy: [:copy_images] do
    source_dir = Rails.root.join("../frontend/app/_styles").expand_path
    destination_dir = Rails.root.join("app/assets/stylesheets/styles")

    FileUtils.mkdir_p(destination_dir)

    Dir.children(source_dir).each do |filename|
      next if filename == "index.css"

      source = source_dir.join(filename)
      next unless source.file?

      destination = destination_dir.join(filename)
      FileUtils.cp(source, destination)
      # puts "Copied #{source} to #{destination}"
    end
  end

  task :copy_images do
    source_dir = Rails.root.join("../frontend/app/_images").expand_path
    destination_dir = Rails.root.join("app/assets/stylesheets/_images")

    FileUtils.mkdir_p(destination_dir)

    Dir.children(source_dir).each do |filename|
      next if filename == "index.css"

      source = source_dir.join(filename)
      next unless source.file?

      destination = destination_dir.join(filename)
      FileUtils.cp(source, destination)
      # puts "Copied #{source} to #{destination}"
    end
  end

end
