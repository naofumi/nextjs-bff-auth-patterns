import "server-only"

import {NextRequest, NextResponse} from "next/server"

const frontendHost = process.env.NEXT_PUBLIC_FRONTEND_HOST

if (!frontendHost) {
  throw new Error("NEXT_PUBLIC_FRONTEND_HOST is not set")
}

const allowedOrigin = new URL(frontendHost).origin

export function rejectInvalidOrigin(req: NextRequest) {
  const requestOrigin = req.headers.get("origin")

  if (!requestOrigin || requestOrigin === "null") {
    return NextResponse.json({error: "Invalid request origin"}, {status: 403})
  }

  try {
    if (new URL(requestOrigin).origin !== allowedOrigin) {
      return NextResponse.json({error: "Invalid request origin"}, {status: 403})
    }
  } catch {
    return NextResponse.json({error: "Invalid request origin"}, {status: 403})
  }
}
