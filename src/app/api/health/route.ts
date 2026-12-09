import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "notum-tecnologia",
    webhookTest: "ok-2026-12-08",
  });
}
