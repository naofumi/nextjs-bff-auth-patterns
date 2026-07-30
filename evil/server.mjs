import {createReadStream} from "node:fs"
import {stat} from "node:fs/promises"
import {createServer} from "node:http"
import path from "node:path"
import {fileURLToPath} from "node:url"

const hostname = process.env.EVIL_HOSTNAME || "127.0.0.1"
const port = Number.parseInt(process.env.EVIL_PORT || "3002", 10)
const publicDirectory = path.join(path.dirname(fileURLToPath(import.meta.url)), "public")

const contentTypes = new Map([
  [".css", "text/css; charset=utf-8"],
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".svg", "image/svg+xml"],
])

const server = createServer(async (request, response) => {
  try {
    const requestUrl = new URL(request.url || "/", `http://${request.headers.host}`)
    const pathname = requestUrl.pathname === "/" ? "/index.html" : requestUrl.pathname
    const filePath = path.resolve(publicDirectory, `.${pathname}`)
    const relativePath = path.relative(publicDirectory, filePath)

    if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
      sendText(response, 403, "Forbidden")
      return
    }

    const file = await stat(filePath)
    if (!file.isFile()) {
      sendText(response, 404, "Not found")
      return
    }

    response.writeHead(200, {
      "Cache-Control": "no-store",
      "Content-Type": contentTypes.get(path.extname(filePath)) || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
    })
    createReadStream(filePath).pipe(response)
  } catch (error) {
    if (error?.code === "ENOENT") {
      sendText(response, 404, "Not found")
      return
    }

    console.error(error)
    sendText(response, 500, "Internal server error")
  }
})

server.listen(port, hostname, () => {
  console.log(`Evil demo server listening at http://${hostname}:${port}`)
  console.log("Open https://evil.app.localhost after starting Caddy")
})

function sendText(response, status, body) {
  response.writeHead(status, {
    "Cache-Control": "no-store",
    "Content-Type": "text/plain; charset=utf-8",
  })
  response.end(body)
}
