import { Bell, Search, User } from "lucide-react";

function Navbar() {
  return (
    <header className="h-16 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between px-6">
      <h1 className="text-xl font-bold text-white">
        AI IDE
      </h1>

      <div className="flex items-center gap-5 text-zinc-300">
        <Search className="cursor-pointer hover:text-white" />
        <Bell className="cursor-pointer hover:text-white" />
        <User className="cursor-pointer hover:text-white" />
      </div>
    </header>
  );
}

export default Navbar;