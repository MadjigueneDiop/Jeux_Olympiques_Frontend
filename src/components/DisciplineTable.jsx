import { Edit, Trash2 } from "lucide-react";

export default function DisciplineTable({ disciplines, loading, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-md p-10 text-center text-gray-400">
        Chargement des disciplines…
      </div>
    );
  }

  if (!disciplines || disciplines.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-10 text-center text-gray-400">
        Aucune discipline enregistrée pour le moment.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="bg-[#1E3A8A] text-white">
            <th className="p-4 text-left">ID</th>
            <th className="p-4 text-left">Nom de la Discipline</th>
            <th className="p-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {disciplines.map((discipline) => (
            <tr key={discipline._id} className="border-b hover:bg-blue-50 transition">
              <td className="p-4 font-semibold text-xs">
                {discipline._id.slice(-6).toUpperCase()}
              </td>
              <td className="p-4">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                  {discipline.nom}
                </span>
              </td>
              <td className="p-4 flex gap-2 justify-center">
                <button
                  onClick={() => onEdit(discipline)}
                  className="bg-yellow-400 hover:bg-yellow-500 text-white p-2 rounded-lg"
                >
                  <Edit size={18} />
                </button>
                <button
                  onClick={() => onDelete(discipline)}
                  className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg"
                >
                  <Trash2 size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}