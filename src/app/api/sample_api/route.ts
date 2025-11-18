import { NextRequest } from "next/server";
import { getAllData } from "@/lib/fetchData";

export async function GET(request: NextRequest) {
  try {
    const data = await getAllData();
    console.log("data:", data[0].State);
    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Failed to fetch voter registration data", error);
    return new Response(
      JSON.stringify({ error: "Failed to fetch voter registration data" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      },
    );
  }
}
