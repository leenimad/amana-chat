
// // app/api/createTokenRequest/route.ts
// import { NextResponse } from "next/server";
// import Ably from "ably";

// export async function GET() {
//   // This is the important line we are looking for in the terminal
//   console.log("API Route Hit! Is ABLY_API_KEY available?", !!process.env.ABLY_API_KEY);

//   if (!process.env.ABLY_API_KEY) {
//     console.error("CRITICAL: ABLY_API_KEY environment variable not found on server.");
//     return NextResponse.json(
//       { error: "Server configuration error: ABLY_API_KEY is not set." },
//       { status: 500 }
//     );
//   }

//   const client = new Ably.Rest(process.env.ABLY_API_KEY);
//   const tokenRequestData = await client.auth.createTokenRequest({
//     clientId: "*",
//   });
//   return NextResponse.json(tokenRequestData);
// }
// app/api/createTokenRequest/route.ts
import { NextResponse } from "next/server";
import Ably from 'ably';

export async function GET() {
  if (!process.env.ABLY_API_KEY) {
    console.error("CRITICAL: ABLY_API_KEY environment variable not found on server.");
    return NextResponse.json({ error: "Server configuration error" }, { status: 500 });
  }

  const client = new Ably.Rest(process.env.ABLY_API_KEY);
  
  const tokenRequestData = await client.auth.createTokenRequest({
    clientId: "*", // Let Ably assign a unique ID to each user
  });

  return NextResponse.json(tokenRequestData);
}