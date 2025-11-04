// // app/components/Chat.tsx
// "use client";

// import React, { useState, FormEvent, useEffect, useRef } from 'react';
// import { useChannel, useAbly } from 'ably/react'; 
// import type { Message } from 'ably';
// import styles from './Chat.module.css';

// const Chat: React.FC = () => {
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [inputValue, setInputValue] = useState<string>('');
//   const scrollRef = useRef<HTMLDivElement>(null);
  
//   const ablyClient = useAbly();
//   // Get our stable, unique connection ID
//   const myClientId = ablyClient.connection.id;

//   const { channel } = useChannel('chat-demo', (message: Message) => {
//     setMessages((prev) => [...prev, message]);
//   });

//   useEffect(() => {
//     if (scrollRef.current) {
//       scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
//     }
//   }, [messages]);

//   const sendMessage = (e: FormEvent) => {
//     e.preventDefault();
//     if (inputValue.trim() && myClientId) { // Ensure we have our ID before sending
//       // THE FIX: Manually include our clientId in the message payload.
//       // This overrides the library's failure to do it automatically.
//       channel.publish({ name: myClientId, data: inputValue });
//       setInputValue('');
//     }
//   };

//   const getMessageClass = (message: Message) => {
//     // The check now compares message.name against our ID.
//     return message.name === myClientId
//       ? `${styles.messageItem} ${styles.myMessage}`
//       : styles.messageItem;
//   };

//   return (
//     <div className={styles.chatContainer}>
//       <div className={styles.chatHeader}>Amana Group Chat</div>
//       <div className={styles.messagesContainer} ref={scrollRef}>
//         <ul className={styles.messageList}>
//           {messages.map((message) => (
//             // We use message.id for the key and message.name for the class check
//             <li key={message.id} className={getMessageClass(message)}>
//               {message.data as string}
//             </li>
//           ))}
//         </ul>
//       </div>
//       <form onSubmit={sendMessage} className={styles.form}>
//         <input
//           value={inputValue}
//           onChange={(e) => setInputValue(e.target.value)}
//           placeholder="Type your message..."
//           className={styles.input}
//           autoFocus
//         />
//         <button type="submit" className={styles.button} disabled={!inputValue.trim()}>
//           Send
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Chat;
// app/components/Chat.tsx (No Avatars)
"use client";

import React, { useState, FormEvent, useEffect, useRef } from 'react';
import { useChannel, useAbly } from 'ably/react'; 
import type { Message } from 'ably';
import styles from './Chat.module.css';

const Chat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState<string>('');
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const ablyClient = useAbly();
  const myClientId = ablyClient.connection.id;

  const { channel } = useChannel('chat-demo', (message: Message) => {
    setMessages((prev) => [...prev, message]);
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && myClientId) {
      channel.publish({ name: myClientId, data: inputValue });
      setInputValue('');
    }
  };

  const formatTimestamp = (time: number | undefined) => {
    if (!time) return '';
    const date = new Date(time);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={styles.chatContainer}>
      <div className={styles.chatHeader}>Amana Group Chat</div>
      <div className={styles.messagesContainer} ref={scrollRef}>
        {messages.map((message) => {
          const isMyMessage = message.name === myClientId;
          return (
            <div 
              key={message.id} 
              className={`${styles.messageRow} ${isMyMessage ? styles.myMessageRow : ''}`}
            >
              <div className={styles.messageBubble}>
                {message.data as string}
              </div>
              <div className={styles.timestamp}>
                {formatTimestamp(message.timestamp)}
              </div>
            </div>
          );
        })}
      </div>
      <form onSubmit={sendMessage} className={styles.form}>
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type your message..."
          className={styles.input}
          autoFocus
        />
        <button type="submit" className={styles.button} disabled={!inputValue.trim()}>
          Send
        </button>
      </form>
    </div>
  );
};

export default Chat;