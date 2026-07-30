import { useState } from "react";
import { Save } from "lucide-react";

const EMPTY_DISCIPLINE = { nom: "" };

export default function DisciplineForm({
  initialValues = EMPTY_DISCIPLINE,
  onSubmit,
  onCancel,
  submitLabel = "Enregistrer",
  submitting = false,
  error = null
}) {
  const [discipline, setDiscipline] = useState({ ...EMPTY_DISCIPLINE, ...initialValues });

  const handleChange = (e) => {
    setDiscipline((prev) => ({ ...prev, nom: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(discipline);
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      {error && (
        <div className="bg-red-50 text-red-700 text-sm px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <div>
        <label className="font-medium text-gray-700 text-sm">Nom de la discipline</label>
        <input
          name="nom"
          placeholder="Ex : Athlétisme"
          className="mt-2 w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
          value={discipline.nom}
          onChange={handleChange}
          required
        />
      </div>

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
          className="flex-1 flex items-center justify-center gap-2 bg-[#1E3A8A] hover:bg-blue-900 disabled:opacity-60 text-white py-3 rounded-lg transition"
        >
          <Save size={20} />
          {submitting ? "Enregistrement…" : submitLabel}
        </button>
      </div>
    </form>
  );
}