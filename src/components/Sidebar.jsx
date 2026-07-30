import { Link, useLocation } from "react-router-dom";
import {LayoutDashboard,Users,Dumbbell,Trophy,Medal} from "lucide-react";

export default function Sidebar() {
  const location = useLocation();
  const menus = [
    {
      name: "Tableau de bord",
      path: "/",
      icon: <LayoutDashboard size={22} />
    },
    {
      name: "Athlètes",
      path: "/athletes",
      icon: <Users size={22} />
    },
    {
      name: "Disciplines",
      path: "/disciplines",
      icon: <Dumbbell size={22} />
    },
    {
      name: "Épreuves",
      path: "/epreuves",
      icon: <Trophy size={22} />
    },
    {
      name: "Résultats",
      path: "/resultats",
      icon: <Medal size={22} />
    },
    {
      name: "Médailles",
      path: "/medals",
      icon: <Medal size={22} />
    }
  ];


  return (
    <aside className="fixed h-screen w-64 bg-[#1E3A8A] text-white shadow-xl">
     <div className="p-6 border-b border-blue-300/30">
        <h2 className="text-xl font-bold tracking-wide">Jeux Olympiques</h2>
      </div>
      <nav className="mt-6 px-4 space-y-2">{menus.map((menu) => (
         <Link
            key={menu.path}
            to={menu.path}
            className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300
              ${
                location.pathname === menu.path

                ? "bg-white text-[#1E3A8A] font-bold shadow-md"

                : "text-white hover:bg-blue-700"
              }

            `}
          >
            {menu.icon}
            <span>
              {menu.name}
            </span>
          </Link>
        ))}
      </nav>
    </aside>
  );}