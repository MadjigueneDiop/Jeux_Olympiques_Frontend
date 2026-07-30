import { useEffect, useState, useCallback } from "react";
import { Plus, X, ListPlus } from "lucide-react";

import MainLayout from "../../layouts/MainLayout";
import DisciplineTable from "../../components/DisciplineTable";
import DisciplineForm from "../../components/DisciplineForm";
import { disciplineApi } from "../../services/Disciplineapi";

export default function Disciplines() {
  const [disciplines, setDisciplines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);

  const [openModal, setOpenModal] = useState(false);
  const [editingDiscipline, setEditingDiscipline] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);

  const loadDisciplines = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const res = await disciplineApi.list();
      setDisciplines(res || []);
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDisciplines();
  }, [loadDisciplines]);

  const openCreateModal = () => {
    setEditingDiscipline(null);
    setFormError(null);
    setOpenModal(true);
  };

  const openEditModal = (discipline) => {
    setEditingDiscipline(discipline);
    setFormError(null);
    setOpenModal(true);
  };

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    setFormError(null);
    try {
      if (editingDiscipline) {
        await disciplineApi.updatePartial(editingDiscipline._id, payload);
      } else {
        await disciplineApi.create(payload);
      }
      setOpenModal(false);
      loadDisciplines();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (discipline) => {
    const confirmed = window.confirm(
      `Supprimer la discipline "${discipline.nom}" ? Cette action est irréversible.`
    );
    if (!confirmed) return;
    try {
      await disciplineApi.remove(discipline._id);
      setDisciplines((prev) => prev.filter((d) => d._id !== discipline._id));
    } catch (err) {
      window.alert(`Suppression impossible : ${err.message}`);
    }
  };

  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-[#1E3A8A]">Gestion des disciplines</h1>
          
          <p className="text-gray-500 mt-1">
            Créer, modifier et supprimer les disciplines proposées aux athlètes
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center  gap-2 bg-[#1E3A8A] hover:bg-blue-900 text-white px-5 py-3 rounded-lg shadow"
        >
          <Plus size={20} />
          Ajouter une discipline
        </button>
      </div>

      {loadError && (
        <div className="bg-red-50 text-red-700 px-4 py-3 rounded-lg mb-6">
          Impossible de charger les disciplines : {loadError}
        </div>
      )}

      <DisciplineTable
        disciplines={disciplines}
        loading={loading}
        onEdit={openEditModal}
        onDelete={handleDelete}
      />

      {openModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white w-full max-w-md rounded-xl p-8 shadow-xl">
            <div className="flex justify-between mb-6">
              <h2 className="text-2xl font-bold text-[#1E3A8A] flex gap-2">
                <ListPlus />
                {editingDiscipline ? "Modifier la discipline" : "Nouvelle discipline"}
              </h2>
              <button onClick={() => setOpenModal(false)}>
                <X />
              </button>
            </div>

            <DisciplineForm
              initialValues={editingDiscipline || undefined}
              onSubmit={handleSubmit}
              onCancel={() => setOpenModal(false)}
              submitting={submitting}
              error={formError}
              submitLabel={editingDiscipline ? "Mettre à jour" : "Enregistrer"}
            />
          </div>
        </div>
      )}
    </MainLayout>
  );
}