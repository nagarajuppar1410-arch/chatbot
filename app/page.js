// "use client";
// import { useState, useEffect } from "react";

// export default function Fetchdata() {
//   const [count, setcount] = useState(0);
//     const [second, setsecond] = useState(0);
//   useEffect(() => {
//     console.log("Count updated:", count);
//   }, [count]);
//   useEffect(() => {
//     const timer = setInterval(() => {
//         setsecond((prev)=>prev+1)
//     }, 1000);
//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <div>
      
//       <p>Seconds: {second}</p>

//     </div>
// //   );
// // }
// "use client";
// import { useState } from "react";

// import Fetchdata from "./fetchdata";
// export default function Home() {
// const[name,setname]=useState("Nagaraj");
//   return (
//     <>
    

//       <Fetchdata/>

//     </>
//   );
// }


"use client";

import { useState, useRef, useEffect } from "react";

import {
  Sidebar,
  Header,
  WelcomeScreen,
  ChatMessages,
  ChatInput,
} from "./style";

export default function Home() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const chatEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [chat, loading]);

  async function sendMessage() {
    if (!message.trim() || loading) return;

    const userMessage = message.trim();

    setChat((prev) => [
      ...prev,
      { sender: "You", text: userMessage },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "API request failed");
      }

      setChat((prev) => [
        ...prev,
        { sender: "Bot", text: data.reply },
      ]);

    } catch (error) {
      setChat((prev) => [
        ...prev,
        {
          sender: "Bot",
          text: error.message || "Something went wrong!",
        },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function newChat() {
    setChat([]);
    setMessage("");
    setSidebarOpen(false);
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#212121] text-white">

      <Sidebar
        chat={chat}
        onNewChat={newChat}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="flex min-w-0 flex-1 flex-col">

        <Header
          onMenuClick={() => setSidebarOpen(true)}
        />

        <section className="flex flex-1 flex-col overflow-y-auto">

          {chat.length === 0 ? (
            <WelcomeScreen onSelect={setMessage} />
          ) : (
            <ChatMessages
              chat={chat}
              loading={loading}
              chatEndRef={chatEndRef}
            />
          )}

        </section>

        <ChatInput
          message={message}
          setMessage={setMessage}
          sendMessage={sendMessage}
          loading={loading}
          inputRef={inputRef}
        />

      </main>
    </div>
  );
}
