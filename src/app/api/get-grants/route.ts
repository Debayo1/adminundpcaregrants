import { db } from "@/libs/firebase";
import { ref, get } from "firebase/database";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
export async function GET(req: Request) {
  //
  const headersList = headers();
  const referer = headersList.get("referer");

  // Fetch data from Firebase Realtime Database
  const applicationsRef = ref(db, "applications");
  const snapshot = await get(applicationsRef);

  let data: any[] = [];
  if (snapshot.exists()) {
    // Convert object of objects to array
    const val = snapshot.val();
    data = Object.keys(val).map(key => ({
      _id: key,
      ...val[key]
    }));
  }

  return NextResponse.json(
    {
      data,
      timestamp: Date.now(), // Add this to ensure unique responses
    },
    {
      status: 200,
      statusText: "OK",
      headers: {
        "Cache-Control":
          "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0",
        Pragma: "no-cache",
        Expires: "-1",
        "Surrogate-Control": "no-store",
      },
    }
  );
}
