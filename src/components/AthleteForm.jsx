import { useState, useEffect } from "react";
import { Save } from "lucide-react";
import { disciplineApi } from "../services/Disciplineapi";

const EMPTY_ATHLETE = {
  nom: "",
  prenom: "",
  sexe: "",
  dateNaissance: "",
  nationalite: "",
  discipline: "",
  taille: "",
  poids: ""
};

// Formulaire réutilisable : utilisé en modal (liste des athlètes) et en page pleine
// (création et modification), pour éviter d'avoir deux formulaires quasi identiques.
export default function AthleteForm({
  initialValues = EMPTY_ATHLETE,
  onSubmit,
  onCancel,
  submitLabel = "Enregistrer",
  submitting = false,
  error = null
}) {
  const [athlete, setAthlete] = useState({ ...EMPTY_ATHLETE, ...initialValues });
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
    setAthlete((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...athlete,
      taille: athlete.taille ? Number(athlete.taille) : undefined,
      poids: athlete.poids ? Number(athlete.poids) : undefined
    };
    onSubmit(payload);
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      {error && (
        <div className="bg-red-50 text-red-700 text-sm px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <Field label="Prénom">
         <input
            name="prenom"
            placeholder="Entrer le prénom"
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
            value={athlete.prenom}
            onChange={handleChange}
            required
          />
        </Field>

        <Field label="Nom">
          
           <input
            name="nom"
            placeholder="Entrer le nom"
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
            value={athlete.nom}
            onChange={handleChange}
            required
          />
        </Field>

        <Field label="Sexe">
          <select name="sexe" className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]" value={athlete.sexe} onChange={handleChange} required>
            <option value="">Sexe</option>
            <option value="M">Masculin</option>
            <option value="F">Féminin</option>
          </select>
        </Field>

        <Field label="Date de naissance">
          <input
            type="date"
            name="dateNaissance"
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
            value={athlete.dateNaissance}
            onChange={handleChange}
          />
        </Field>

        <Field label="Nationalité">
          <input
            name="nationalite"
            placeholder="Ex: Sénégal"
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
            value={athlete.nationalite}
            onChange={handleChange}
          />
        </Field>

        <Field label="Discipline">
          <select
            name="discipline"
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
            value={athlete.discipline}
            onChange={handleChange}
          >
            <option value="">Choisir une discipline</option>
            {disciplines.map((d) => (
              <option key={d._id} value={d._id}>
                {d.nom}
              </option>
            ))}
          </select>
          {disciplinesError && (
            <p className="text-xs text-red-600 mt-1">
              Impossible de charger les disciplines : {disciplinesError}
            </p>
          )}
        </Field>

        <Field label="Taille (m)">
          <input
            type="number"
            step="0.01"
            name="taille"
            placeholder="1.75"
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
            value={athlete.taille}
            onChange={handleChange}
          />
        </Field>

        <Field label="Poids (kg)">
          <input
            type="number"
            step="0.1"
            name="poids"
            placeholder="60"
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
            value={athlete.poids}
            onChange={handleChange}
          />
        </Field>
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

function Field({ label, children }) {
  return (
    <div>
      <label className="font-medium text-gray-700 text-sm">{label}</label>
      <div className="mt-2">{children}</div>
    </div>
  );
}