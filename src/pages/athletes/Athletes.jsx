import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

import MainLayout from "../../layouts/MainLayout";
import AthleteTable from "../../components/AthleteTable";
import AthleteForm from "../../components/AthleteForm";
import { athleteApi } from "../../services/Athleteapi";
import { disciplineApi } from "../../services/Disciplineapi";

import { Plus, X, UserPlus, Search } from "lucide-react";

const SEXE_OPTIONS = [
  { value: "", label: "Sexe" },
  { value: "M", label: "Masculin" },
  { value: "F", label: "Féminin" }
];

export default function Athletes() {
  const navigate = useNavigate();

  const [athletes, setAthletes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [disciplines, setDisciplines] = useState([]);

  const [filters, setFilters] = useState({
    nom: "",
    prenom: "",
    sexe: "",
    nationalite: "",
    discipline: ""
  });

  const [openModal, setOpenModal] = useState(false);
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState(null);

  const loadAthletes = useCallback(async (activeFilters) => {
    setLoading(true);
    setLoadError(null);
    try {
      const res = await athleteApi.list(activeFilters);
      setAthletes(res.data || []);
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAthletes();
  }, [loadAthletes]);

  useEffect(() => {
    disciplineApi.list().then(setDisciplines).catch(() => {});
  }, []);

  const handleFilterChange = (field) => (e) => {
    setFilters((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSearch = () => {
    loadAthletes(filters);
  };

  const handleCreate = async (payload) => {
    setCreating(true);
    setCreateError(null);
    try {
      await athleteApi.create(payload);
      setOpenModal(false);
      loadAthletes(filters);
    } catch (err) {
      setCreateError(err.message);
    } finally {
      setCreating(false);
    }
  };

  const handleView = (athlete) => navigate(`/athletes/${athlete._id}`);
  const handleEdit = (athlete) => navigate(`/athletes/${athlete._id}/modifier`);

  const handleDelete = async (athlete) => {
    const confirmed = window.confirm(
      `Supprimer ${athlete.prenom} ${athlete.nom} ? Cette action est irréversible.`
    );
    if (!confirmed) return;
    try {
      await athleteApi.remove(athlete._id);
      setAthletes((prev) => prev.filter((a) => a._id !== athlete._id));
    } catch (err) {
      window.alert(`Suppression impossible : ${err.message}`);
    }
  };

  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-[#1E3A8A] ">Gestion des athlètes</h1>
          <p className="text-gray-500 mt-1">Créer, modifier, supprimer et rechercher les athlètes</p>
        </div>
        <button
          onClick={() => setOpenModal(true)}
          className="flex items-center gap-2 bg-[#1E3A8A] hover:bg-blue-900 text-white px-5 py-3 rounded-lg shadow"
        >
          <Plus size={20} />
          Ajouter un athlète
        </button>
      </div>
      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold text-[#1E3A8A] flex items-center gap-2 mb-5">
          <Search size={22} />
          Recherche avancée
        </h2>

        <div className="grid grid-cols-5 gap-4">
           <input
            placeholder="Prénom"
            className="border rounded-lg p-3"
            value={filters.prenom}
            onChange={handleFilterChange("prenom")}
          />
          
          <input
            placeholder="Nom"
            className="border rounded-lg p-3"
            value={filters.nom}
            onChange={handleFilterChange("nom")}
          />

          <select
            className="border rounded-lg p-3"
            value={filters.sexe}
            onChange={handleFilterChange("sexe")}
          >
            {SEXE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <input
            placeholder="Nationalité"
            className="border rounded-lg p-3"
            value={filters.nationalite}
            onChange={handleFilterChange("nationalite")}
          />

          <select
            className="border rounded-lg p-3"
            value={filters.discipline}
            onChange={handleFilterChange("discipline")}
          >
            <option value="">Discipline</option>
            {disciplines.map((d) => (
              <option key={d._id} value={d._id}>
                {d.nom}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleSearch}
          className="mt-5 bg-[#1E3A8A] text-white px-6 py-3 rounded-lg"
        >
          <Search size={18} className="inline mr-2" />
          Rechercher
        </button>
      </div>

      {loadError && (
        <div className="bg-red-50 text-red-700 px-4 py-3 rounded-lg mb-6">
          Impossible de charger les athlètes : {loadError}
        </div>
      )}

      <AthleteTable
        athletes={athletes}
        loading={loading}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      {openModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white w-full max-w-2xl rounded-xl p-8 shadow-xl">
            <div className="flex justify-between mb-6">
              <h2 className="text-2xl font-bold text-[#1E3A8A] flex gap-2">
                <UserPlus />
                Nouvel athlète
              </h2>

              <button onClick={() => setOpenModal(false)}>
                <X />
              </button>
            </div>

            <AthleteForm
              onSubmit={handleCreate}
              onCancel={() => setOpenModal(false)}
              submitting={creating}
              error={createError}
            />
          </div>
        </div>
      )}
    </MainLayout>
  );
}