

// // app/components/AblyProvider.tsx
// "use client";

// import { AblyProvider } from "ably/react";
// import Ably, { type TokenParams, type TokenDetails } from "ably";
// import { ReactNode } from "react";

// const fullAuthUrl = `${process.env.NEXT_PUBLIC_APP_URL}/api/createTokenRequest`;

// const ablyAuthCallback = async (
//   tokenParams: TokenParams,
//   callback: (error: any, tokenRequestOrDetails: TokenDetails | string | null) => void
// ) => {
//   try {
//     const response = await fetch(fullAuthUrl);
//     if (!response.ok) {
//       throw new Error(`Failed to fetch token: ${response.status}`);
//     }
//     const tokenDetails = await response.json();
//     callback(null, tokenDetails);
//   } catch (error) {
//     console.error("authCallback: Error fetching token.", error);
//     callback(error, null);
//   }
// };

// const client = new Ably.Realtime({
//   authCallback: ablyAuthCallback
// });

// export function AblyProviderComponent({ children }: { children: ReactNode }) {
//   return <AblyProvider client={client}>{children}</AblyProvider>;
// }
// app/components/AblyProvider.tsx
"use client";

import { AblyProvider } from "ably/react";
import Ably, { type TokenParams, type TokenDetails } from "ably";
import { ReactNode } from "react";

const fullAuthUrl = `${process.env.NEXT_PUBLIC_APP_URL}/api/createTokenRequest`;

const ablyAuthCallback = async (
  tokenParams: TokenParams,
  callback: (error: any, tokenRequestOrDetails: TokenDetails | string | null) => void
) => {
  try {
    const response = await fetch(fullAuthUrl);
    if (!response.ok) {
      throw new Error(`Failed to fetch token: ${response.status}`);
    }
    const tokenDetails = await response.json();
    callback(null, tokenDetails);
  } catch (error) {
    console.error("authCallback: Error fetching token.", error);
    callback(error, null);
  }
};

const client = new Ably.Realtime({
  authCallback: ablyAuthCallback
});

export function AblyProviderComponent({ children }: { children: ReactNode }) {
  return <AblyProvider client={client}>{children}</AblyProvider>;
}