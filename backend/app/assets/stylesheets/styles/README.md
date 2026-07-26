# Styles

We use the same CSS files for Next.js and Rails. The Next.js directory in `/frontend` hosts the source CSS files.

Styles in this directory are copied from `frontend/app/styles/` except for `index.css`. **Do not edit these files directly since they will be overwritten.** Instead, edit the files in `frontend/app/styles/` and run `rake styles:copy` to update these files.
