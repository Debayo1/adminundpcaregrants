import { db } from "@/libs/firebase";
import { ref, get } from "firebase/database";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(req: Request) {
  try {
    const feedbackRef = ref(db, "feedbacks");
    const snapshot = await get(feedbackRef);

    if (snapshot.exists()) {
      const data = snapshot.val();
      // Convert object to array
      const dataArray = Object.keys(data).map((key) => ({
        _id: key,
        ...data[key],
      }));

      return NextResponse.json(
        {
          data: dataArray.reverse(), // Show newest first
          timestamp: Date.now(),
        },
        {
          status: 200,
          headers: {
            "Cache-Control": "no-store, max-age=0",
          },
        }
      );
    } else {
      return NextResponse.json({ data: [] }, { status: 200 });
    }
  } catch (error) {
    console.error("Error fetching feedbacks:", error);
    return NextResponse.json(
      { message: "Failed to fetch feedbacks" },
      { status: 500 }
    );
  }
}
