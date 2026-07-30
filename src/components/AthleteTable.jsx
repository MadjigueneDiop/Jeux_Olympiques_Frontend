import { Edit, Trash2, Eye } from "lucide-react";

const SEXE_LABEL = { M: "Masculin", F: "Féminin" };

function formatDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleDateString("fr-FR");
}

export default function AthleteTable({ athletes, loading, onView, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-md p-10 text-center text-gray-400">
        Chargement des athlètes…
      </div>
    );
  }

  if (!athletes || athletes.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-10 text-center text-gray-400">
        Aucun athlète ne correspond à ces critères.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="bg-[#1E3A8A] text-white">
            <th className="p-4">ID</th>
            <th className="p-4">Prénom</th>
            <th className="p-4">Nom</th>
            <th className="p-4">Sexe</th>
            <th className="p-4">Date naissance</th>
            <th className="p-4">Nationalité</th>
            <th className="p-4">Discipline</th>
            <th className="p-4">Taille</th>
            <th className="p-4">Poids</th>
            <th className="p-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {athletes.map((athlete) => (
            <tr key={athlete._id} className="border-b hover:bg-blue-50 transition">
              <td className="p-4 font-semibold text-xs">{athlete._id.slice(-6).toUpperCase()}</td>
              <td className="p-4">{athlete.prenom}</td>
              <td className="p-4">{athlete.nom}</td>
              <td className="p-4">
                <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full">
                  {SEXE_LABEL[athlete.sexe] || athlete.sexe}
                </span>
              </td>
              <td className="p-4">{formatDate(athlete.dateNaissance)}</td>
              <td className="p-4">
                <span className="bg-blue-100 text-[#1E3A8A] px-3 py-1 rounded-full">
                  {athlete.nationalite}
                </span>
              </td>
              <td className="p-4">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                  {athlete.discipline?.nom || "—"}
                </span>
              </td>
              <td className="p-4">{athlete.taille ? `${athlete.taille} m` : "—"}</td>
              <td className="p-4">{athlete.poids ? `${athlete.poids} kg` : "—"}</td>
              <td className="p-4 flex gap-2">
                <button
                  onClick={() => onView(athlete)}
                  className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg"
                >
                  <Eye size={18} />
                </button>
                <button
                  onClick={() => onEdit(athlete)}
                  className="bg-yellow-400 hover:bg-yellow-500 text-white p-2 rounded-lg"
                >
                  <Edit size={18} />
                </button>
                <button
                  onClick={() => onDelete(athlete)}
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