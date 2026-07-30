import { useEffect, useState, useCallback } from "react";
import MainLayout from "../../layouts/MainLayout";
import EpreuveTable from "../../components/EpreuveTable";
import EpreuveForm from "../../components/EpreuveForm";
import { epreuveApi } from "../../services/Epreuveapi";
import { disciplineApi } from "../../services/Disciplineapi";

import { Plus, X, Search } from "lucide-react";

export default function Epreuves() {
  const [epreuves, setEpreuves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);

  const [disciplines, setDisciplines] = useState([]);

  const [searchDate, setSearchDate] = useState("");
  const [searchDiscipline, setSearchDiscipline] = useState("");

  const [openModal, setOpenModal] = useState(false);
  const [editingEpreuve, setEditingEpreuve] = useState(null); 
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);

  const loadEpreuves = useCallback(async (filters) => {
    setLoading(true);
    setLoadError(null);
    try {
      const data = await epreuveApi.list(filters);
      setEpreuves(data || []);
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEpreuves();
  }, [loadEpreuves]);

  useEffect(() => {
    disciplineApi.list().then(setDisciplines).catch(() => {});
  }, []);

  const handleSearch = () => {
    loadEpreuves({ date: searchDate, discipline: searchDiscipline });
  };

  const openCreateModal = () => {
    setEditingEpreuve(null);
    setFormError(null);
    setOpenModal(true);
  };

  const openEditModal = (epreuve) => {
    setEditingEpreuve({
      ...epreuve,
      date: epreuve.date ? epreuve.date.slice(0, 10) : "",
      discipline: epreuve.discipline?._id || ""
    });
    setFormError(null);
    setOpenModal(true);
  };

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    setFormError(null);
    try {
      if (editingEpreuve) {
        await epreuveApi.updatePartial(editingEpreuve._id, payload);
      } else {
        await epreuveApi.create(payload);
      }
      setOpenModal(false);
      loadEpreuves({ date: searchDate, discipline: searchDiscipline });
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (epreuve) => {
    const confirmed = window.confirm(`Supprimer l'épreuve "${epreuve.nom}" ?`);
    if (!confirmed) return;
    try {
      await epreuveApi.remove(epreuve._id);
      setEpreuves((prev) => prev.filter((e) => e._id !== epreuve._id));
    } catch (err) {
      window.alert(`Suppression impossible : ${err.message}`);
    }
  };

  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-[#1E3A8A] flex items-center gap-3">
            Gestion des épreuves
          </h1>
          <p className="text-gray-500 mt-2">Créer, modifier et rechercher les compétitions</p>
        </div>

        <button
          onClick={openCreateModal}
          className="flex items-center gap-2  bg-[#1E3A8A] text-white px-5 py-3 rounded-lg hover:bg-blue-900"
        >
          <Plus />
          Ajouter une épreuve
        </button>
      </div>
      <div className="bg-white p-5 rounded-xl shadow mb-6">
        <h2 className="font-bold text-[#1E3A8A] mb-4 flex gap-2 items-center">
          <Search />
          Recherche
        </h2>

        <div className="grid grid-cols-2 gap-4">
          <input
            type="date"
            value={searchDate}
            onChange={(e) => setSearchDate(e.target.value)}
            className="border rounded-lg p-3"
          />

          <select
            value={searchDiscipline}
            onChange={(e) => setSearchDiscipline(e.target.value)}
            className="border rounded-lg p-3"
          >
            <option value="">Toutes les disciplines</option>
            {disciplines.map((d) => (
              <option key={d._id} value={d._id}>
                {d.nom}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleSearch}
          className="mt-4 bg-[#1E3A8A] text-white px-6 py-3 rounded-lg"
        >
          <Search size={18} className="inline mr-2" />
          Rechercher
        </button>
      </div>

      {loadError && (
        <div className="bg-red-50 text-red-700 px-4 py-3 rounded-lg mb-6">
          Impossible de charger les épreuves : {loadError}
        </div>
      )}
      <div className="bg-white rounded-xl shadow p-6">
        <EpreuveTable
          epreuves={epreuves}
          loading={loading}
          editEpreuve={openEditModal}
          deleteEpreuve={handleDelete}
        />
      </div>
      {openModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl w-full max-w-xl">
            <div className="flex justify-between mb-5">
              <h2 className="text-2xl font-bold text-[#1E3A8A]">
                {editingEpreuve ? "Modifier épreuve" : "Ajouter épreuve"}
              </h2>
              <button onClick={() => setOpenModal(false)}>
                <X />
              </button>
            </div>

            <EpreuveForm
              initialValues={editingEpreuve || undefined}
              onSubmit={handleSubmit}
              onCancel={() => setOpenModal(false)}
              submitting={submitting}
              error={formError}
              submitLabel={editingEpreuve ? "Mettre à jour" : "Enregistrer"}
            />
          </div>
        </div>
      )}
    </MainLayout>
  );
}