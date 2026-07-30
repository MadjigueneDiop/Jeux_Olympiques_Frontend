import { Trash2, Medal } from "lucide-react";

const medailleStyles = {
  Or: "bg-yellow-100 text-yellow-800",
  Argent: "bg-gray-200 text-gray-700",
  Bronze: "bg-orange-100 text-orange-700"
};

function MedailleBadge({ medaille }) {
  if (!medaille) {
    return <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-500">—</span>;
  }

  return (
    <span
      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full ${
        medailleStyles[medaille] || "bg-gray-100 text-gray-600"
      }`}
    >
      <Medal size={16} />
      {medaille}
    </span>
  );
}

export default function ResultatTable({ resultats = [], loading = false, onDelete }) {
  if (loading) {
    return (
      <div className="p-10 text-center text-gray-500">
        Chargement des résultats...
      </div>
    );
  }

  if (!resultats.length) {
    return (
      <div className="p-10 text-center text-gray-500">
        Aucun résultat enregistré pour le moment.
      </div>
    );
  }

  return (
    <table className="w-full">
      <thead>
        <tr className="bg-[#1E3A8A] text-white">
          <th className="p-4 text-left">Athlète</th>
          <th className="p-4 text-left">Pays</th>
          <th className="p-4 text-left">Épreuve</th>
          <th className="p-4 text-left">Rang</th>
          <th className="p-4 text-left">Performance</th>
          <th className="p-4 text-left">Médaille</th>
          <th className="p-4 text-left">Actions</th>
        </tr>
      </thead>
      <tbody>
        {resultats.map((r) => (
          <tr key={r._id || r.id} className="border-b hover:bg-blue-50">
            <td className="p-4 font-bold">
              {r.athlete?.prenom} {r.athlete?.nom}
            </td>
            <td className="p-4">{r.athlete?.nationalite}</td>
            <td className="p-4">{r.epreuve?.nom}</td>
            <td className="p-4">{r.rang}</td>
            <td className="p-4">{r.performance}</td>
            <td className="p-4">
              <MedailleBadge medaille={r.medaille} />
            </td>
            <td className="p-4">
              <button
                onClick={() => onDelete?.(r._id || r.id)}
                className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg"
                title="Supprimer"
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