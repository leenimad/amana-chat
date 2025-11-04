
// // app/layout.tsx

// import type { Metadata } from "next";
// import { Inter } from "next/font/google";
// import "./globals.css";
// import { AblyProviderComponent } from "./components/AblyProvider"; // Make sure path is correct

// const inter = Inter({ subsets: ["latin"] });

// export const metadata: Metadata = {
//   title: "Amana Chat",
//   description: "Real-time chat with Ably and Next.js",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <body className={inter.className}>
//         <AblyProviderComponent>{children}</AblyProviderComponent>
//       </body>
//     </html>
//   );
// }
// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AblyProviderComponent } from "./components/AblyProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata = { title: "Amana Chat" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AblyProviderComponent>{children}</AblyProviderComponent>
      </body>
    </html>
  );
}