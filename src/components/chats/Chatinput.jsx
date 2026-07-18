import { Send } from "lucide-react";

function ChatInput() {
  return (
    <div className="border-t border-zinc-800 p-4 flex gap-3">

      <input
        type="text"
        placeholder="Ask AI anything..."
        className="flex-1 rounded-lg bg-zinc-900 px-4 py-3 outline-none"
      />

      <button className="bg-blue-600 hover:bg-blue-700 rounded-lg px-4">
        <Send size={18} />
      </button>

    </div>
  );
}

export default ChatInput;