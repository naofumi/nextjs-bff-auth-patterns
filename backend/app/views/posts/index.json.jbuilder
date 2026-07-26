json.key_format! camelize: :lower

json.array! @posts, partial: "posts/post", as: :post
