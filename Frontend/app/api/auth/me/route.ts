
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const accessToken = request.cookies.get("access_token")?.value;

    if (!accessToken) {
      return NextResponse.json(
        { detail: "Not authenticated" },
        { status: 401 }
      );
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/auth/me`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        cache: "no-store",
      }
    );

    const data = await response.json();

    if (!response.ok) {
      const result = NextResponse.json(data, {
        status: response.status,
      });

      if (response.status === 401) {
        result.cookies.delete("access_token");
      }

      return result;
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { detail: "Unable to verify session" },
      { status: 500 }
    );
  }
}
