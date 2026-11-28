
"use client";

export function Sidebar({ chat, onNewChat, open, onClose }) {
  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-20 bg-black/50 md:hidden"
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-30 flex w-72 flex-col border-r border-white/10 bg-[#171717] p-3 transition-transform md:static md:translate-x-0 ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}>
        <div className="mb-6 flex items-center justify-between px-2 py-2">
          <h1 className="text-xl font-bold">
            AI <span className="text-green-400">Chat</span>
          </h1>

          <button onClick={onClose} className="md:hidden text-gray-400">
            ✕
          </button>
        </div>

        <button
          onClick={onNewChat}
          className="flex items-center gap-3 rounded-xl border border-white/10 px-4 py-3 text-sm hover:bg-white/10"
        >
          <span className="text-xl">＋</span>
          New Chat
        </button>

        <div className="mt-8 flex-1 overflow-y-auto">
          <p className="mb-3 px-3 text-xs font-semibold uppercase text-gray-500">
            Recent Chats
          </p>

          {chat.length > 0 ? (
            <p className="truncate rounded-lg px-3 py-3 text-sm text-gray-300">
              {chat.find((item) => item.sender === "You")?.text}
            </p>
          ) : (
            <p className="px-3 text-sm text-gray-500">
              Your conversations will appear here.
            </p>
          )}
        </div>

        <div className="border-t border-white/10 pt-4">
          <div className="flex items-center gap-3 rounded-xl p-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-600 font-bold">
              U
            </div>
            <div>
              <p className="text-sm font-medium">My Account</p>
              <p className="text-xs text-gray-500">AI Assistant</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export function Header({ onMenuClick }) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 px-4 md:px-8">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="md:hidden rounded-lg p-2 hover:bg-white/10">
          ☰
        </button>
        <h2 className="text-base font-semibold">AI Assistant</h2>
      </div>

      <div className="flex items-center gap-2 text-xs text-green-400">
        <span className="h-2 w-2 rounded-full bg-green-400" />
        Online
      </div>
    </header>
  );
}

export function WelcomeScreen({ onSelect }) {
  const suggestions = [
    ["💡", "Explain a concept", "Explain artificial intelligence simply"],
    ["💻", "Write code", "Write a JavaScript program"],
    ["📚", "Study help", "Give me a study plan for programming"],
    ["🚀", "Generate ideas", "Suggest some interesting project ideas"],
  ];

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-5 text-center">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-green-400 to-emerald-700 text-3xl">
        ✦
      </div>

      <h1 className="text-3xl font-semibold md:text-4xl">
        How can I help you today?
      </h1>

      <p className="mt-3 max-w-md text-sm text-gray-400">
        Ask me anything. I'm here to help you learn, explore ideas,
        solve problems and more.
      </p>

      <div className="mt-9 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
        {suggestions.map(([icon, title, prompt]) => (
          <button
            key={title}
            onClick={() => onSelect(prompt)}
            className="rounded-xl border border-white/10 bg-[#2a2a2a] p-4 text-left transition hover:border-green-500/40 hover:bg-[#303030]"
          >
            <span className="text-xl">{icon}</span>
            <p className="mt-3 text-sm font-medium">{title}</p>
            <p className="mt-1 text-xs text-gray-400">{prompt}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

export function ChatMessages({ chat, loading, chatEndRef }) {
  return (
    <div className="mx-auto w-full max-w-3xl flex-1 space-y-8 px-4 py-8 md:px-6">
      {chat.map((item, index) => (
        <div
          key={index}
          className={`flex gap-3 ${
            item.sender === "You" ? "flex-row-reverse" : ""
          }`}
        >
          <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
            item.sender === "You" ? "bg-blue-600" : "bg-green-600"
          }`}>
            {item.sender === "You" ? "U" : "AI"}
          </div>

          <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-7 ${
            item.sender === "You" ? "bg-[#303030] text-white" : "text-gray-200"
          }`}>
            <p className="mb-1 text-xs font-semibold text-gray-400">
              {item.sender === "You" ? "You" : "AI Assistant"}
            </p>
            <p className="whitespace-pre-wrap break-words">{item.text}</p>
          </div>
        </div>
      ))}

      {loading && (
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-600 text-sm font-bold">
            AI
          </div>
          <div className="flex gap-1 rounded-xl bg-[#303030] px-4 py-4">
            <span className="h-2 w-2 animate-bounce rounded-full bg-green-400" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-green-400 [animation-delay:150ms]" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-green-400 [animation-delay:300ms]" />
          </div>
        </div>
      )}

      <div ref={chatEndRef} />
    </div>
  );
}

export function ChatInput({ message, setMessage, sendMessage, loading, inputRef }) {
  return (
    <footer className="shrink-0 px-4 pb-5 pt-2 md:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-end gap-3 rounded-2xl border border-white/10 bg-[#303030] p-3 shadow-lg focus-within:border-green-500/50">
          <textarea
            ref={inputRef}
            rows={1}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
            placeholder="Message AI Assistant..."
            className="max-h-36 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-sm text-white outline-none placeholder:text-gray-500"
          />

          <button
            onClick={sendMessage}
            disabled={!message.trim() || loading}
            aria-label="Send message"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-600 text-white transition hover:bg-green-500 disabled:cursor-not-allowed disabled:bg-gray-600"
          >
            ↑
          </button>
        </div>

        <p className="mt-3 text-center text-xs text-gray-500">
          AI can make mistakes. Check important information.
        </p>
      </div>
    </footer>
  );
}
