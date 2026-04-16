import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "historysite",
    timestamp: new Date().toISOString()
  });
}
