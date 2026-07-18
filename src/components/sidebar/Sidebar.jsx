import { Home, MessageSquare, FolderOpen, Settings } from "lucide-react";

function Sidebar() {
  const menuItems = [
    { icon: <Home size={20} />, label: "Home" },
    { icon: <MessageSquare size={20} />, label: "Chats" },
    { icon: <FolderOpen size={20} />, label: "Projects" },
    { icon: <Settings size={20} />, label: "Settings" },
  ];

  return (
    <aside className="w-64 h-screen bg-zinc-900 border-r border-zinc-800">
      <div className="p-5">
        <h1 className="text-2xl font-bold text-white">
          🤖 AI IDE
        </h1>

        <button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 rounded-lg p-3">
          + New Chat
        </button>
      </div>

      <nav className="px-3 mt-5">
        {menuItems.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-zinc-800 cursor-pointer"
          >
            {item.icon}
            <span>{item.label}</span>
          </div>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;