import { User } from "lucide-react";

export default function Navbar() {
  return (
<header className="fixed top-0 left-64 right-0 z-50 bg-white shadow-md h-20 px-8 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-[#1E3A8A]">
          Olympic Management System
        </h1>
        <p className="text-sm text-gray-500">
          Administration des Jeux Olympiques
        </p>
      </div>

      <div className="flex items-center gap-5">
        <div className="flex items-center gap-3 border-l pl-5">
          <div className="bg-[#1E3A8A] text-white w-10 h-10 rounded-full flex items-center justify-center">
            <User size={22} />
          </div>

          <div>
            <p className="font-bold text-[#1E3A8A]">Admin</p>
            <p className="text-xs text-gray-500">Administrateur</p>
          </div>
        </div>
      </div>
    </header>
  );
}