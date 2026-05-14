import { NextRequest, NextResponse } from "next/server";

const BASE_URL = "https://api.gcuh-cms.cloud/api";

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  const loginRes = await fetch(`${BASE_URL}/user/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const loginData = await loginRes.json();

  if (!loginRes.ok) {
    return NextResponse.json({ error: "Login failed" }, { status: 401 });
  }

  const token = loginData.token;

  const userRes = await fetch(`${BASE_URL}/user/user-details`, {
    headers: { token },
  });

  const userData = await userRes.json();

  return NextResponse.json({
    user: userData.userdetails,
    token,
  });
}