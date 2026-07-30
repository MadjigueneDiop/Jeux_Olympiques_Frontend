import { Edit, Trash2 } from "lucide-react";

function formatDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleDateString("fr-FR");
}

export default function EpreuveTable({ epreuves, loading, editEpreuve, deleteEpreuve }) {
  if (loading) {
    return (
      <div className="text-center text-gray-400 p-10">Chargement des épreuves…</div>
    );
  }

  if (!epreuves || epreuves.length === 0) {
    return (
      <div className="text-center text-gray-400 p-10">
        Aucune épreuve ne correspond à ces critères.
      </div>
    );
  }

  return (
    <table className="w-full">
      <thead>
        <tr className="bg-[#1E3A8A] text-white">
          <th className="p-4">Nom de l'épreuve</th>
          <th className="p-4">Date</th>
          <th className="p-4">Discipline</th>
          <th className="p-4">Lieu</th>
          <th className="p-4">Actions</th>
        </tr>
      </thead>
      <tbody>
        {epreuves.map((e) => (
          <tr key={e._id} className="border-b hover:bg-blue-50">
            <td className="p-4 font-semibold">{e.nom}</td>
            <td className="p-4">{formatDate(e.date)}</td>
            <td className="p-4">
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                {e.discipline?.nom || "—"}
              </span>
            </td>
            <td className="p-4">{e.lieu || "—"}</td>
            <td className="p-4 flex gap-2">
              <button
                onClick={() => editEpreuve(e)}
                className="bg-yellow-400 text-white p-2 rounded"
              >
                <Edit size={18} />
              </button>
              <button
                onClick={() => deleteEpreuve(e)}
                className="bg-red-600 text-white p-2 rounded"
              >
                <Trash2 size={18} />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}