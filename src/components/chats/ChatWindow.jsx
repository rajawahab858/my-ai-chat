import ChatInput from "./ChatInput";

function ChatWindow() {
  return (
    <div className="flex flex-col h-full bg-zinc-950">

      {/* Chat Header */}
      <div className="h-14 border-b border-zinc-800 flex items-center px-5">
        <h2 className="text-lg font-semibold text-white">
          AI Assistant
        </h2>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4">

        <div className="bg-zinc-800 rounded-xl p-4 w-fit max-w-md">
          👋 Hello Abdul Wahab! I'm your AI coding assistant.
        </div>

        <div className="bg-blue-600 rounded-xl p-4 ml-auto w-fit max-w-md">
          Help me build an AI IDE.
        </div>

      </div>

      <ChatInput />

    </div>
  );
}

export default ChatWindow;