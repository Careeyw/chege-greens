import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    console.log(
      "========== MPESA CALLBACK =========="
    );

    console.log(JSON.stringify(body, null, 2));

    console.log(
      "===================================="
    );

    return NextResponse.json({
      ResultCode: 0,
      ResultDesc: "Accepted",
    });
  } catch (error) {
    console.error("Callback Error:", error);

    return NextResponse.json(
      {
        ResultCode: 1,
        ResultDesc: "Error",
      },
      {
        status: 500,
      }
    );
  }
}