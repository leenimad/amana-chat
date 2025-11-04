// app/page.tsx
"use client";

import Chat from "./components/chat";
import { ChannelProvider } from "ably/react";

export default function Home() {
  return (
    <main>
      <ChannelProvider channelName="chat-demo">
        <Chat />
      </ChannelProvider>
    </main>
  );
}