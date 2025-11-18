import { NextRequest } from "next/server";
import { getAllData } from "@/lib/fetchData";

export async function GET(request: NextRequest) {
  try {
    const data = await getAllData();
    return new Response(JSON.stringify({ success: true, data }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Failed to fetch voter registration data", error);
    return new Response(
      JSON.stringify({ success: false, error: "Internal Server Error" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      },
    );
  }
}
