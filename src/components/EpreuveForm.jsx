import { useState, useEffect } from "react";
import { Save } from "lucide-react";
import { disciplineApi } from "../services/Disciplineapi";

const EMPTY_EPREUVE = { nom: "", date: "", discipline: "", lieu: "" };

export default function EpreuveForm({
  initialValues = EMPTY_EPREUVE,
  onSubmit,
  onCancel,
  submitLabel = "Enregistrer",
  submitting = false,
  error = null
}) {
  const [epreuve, setEpreuve] = useState({ ...EMPTY_EPREUVE, ...initialValues });
  const [disciplines, setDisciplines] = useState([]);
  const [disciplinesError, setDisciplinesError] = useState(null);

  useEffect(() => {
    disciplineApi
      .list()
      .then((data) => setDisciplines(data || []))
      .catch((err) => setDisciplinesError(err.message));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEpreuve((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(epreuve);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-red-50 text-red-700 text-sm px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <input
        name="nom"
        value={epreuve.nom}
        onChange={handleChange}
        placeholder="Nom de l'épreuve"
        className="w-full border p-3 rounded-lg"
        required
      />

      <input
        type="date"
        name="date"
        value={epreuve.date}
        onChange={handleChange}
        className="w-full border p-3 rounded-lg"
        required
      />

      <select
        name="discipline"
        value={epreuve.discipline}
        onChange={handleChange}
        className="w-full border p-3 rounded-lg"
        required
      >
        <option value="">Choisir discipline</option>
        {disciplines.map((d) => (
          <option key={d._id} value={d._id}>
            {d.nom}
          </option>
        ))}
      </select>
      {disciplinesError && (
        <p className="text-xs text-red-600">
          Impossible de charger les disciplines : {disciplinesError}
        </p>
      )}

      <input
        name="lieu"
        value={epreuve.lieu}
        onChange={handleChange}
        placeholder="Lieu"
        className="w-full border p-3 rounded-lg"
      />

      <div className="flex gap-3">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 border border-gray-300 text-gray-600 py-3 rounded-lg hover:bg-gray-50"
          >
            Annuler
          </button>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 flex items-center justify-center gap-2 bg-[#1E3A8A] hover:bg-blue-900 disabled:opacity-60 text-white py-3 rounded-lg"
        >
          <Save size={18} />
          {submitting ? "Enregistrement…" : submitLabel}
        </button>
      </div>
    </form>
  );
}