import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Edit } from "lucide-react";

import MainLayout from "../../layouts/MainLayout";
import AthleteForm from "../../components/AthleteForm";
import { athleteApi } from "../../services/Athleteapi";

function toDateInputValue(iso) {
  if (!iso) return "";
  return new Date(iso).toISOString().slice(0, 10);
}

export default function EditAthlete() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [athlete, setAthlete] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    athleteApi
      .get(id)
      .then((res) => {
        if (cancelled) return;
        setAthlete({
          ...res.data,
          dateNaissance: toDateInputValue(res.data.dateNaissance),
          discipline: res.data.discipline?.nom || ""
        });
      })
      .catch((err) => {
        if (!cancelled) setLoadError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      await athleteApi.updatePartial(id, payload);
      navigate(`/athletes/${id}`);
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#1E3A8A] flex items-center gap-3">
            <Edit size={30} />
            Modifier un athlète
          </h1>
          <p className="text-gray-500 mt-2">Mettre à jour les informations de l'athlète</p>
        </div>

        {loading && <p className="text-gray-400">Chargement…</p>}

        {!loading && loadError && (
          <p className="text-red-600">Athlète introuvable : {loadError}</p>
        )}

        {!loading && athlete && (
          <div className="bg-white shadow-md rounded-xl p-8">
            <AthleteForm
              initialValues={athlete}
              onSubmit={handleSubmit}
              onCancel={() => navigate(`/athletes/${id}`)}
              submitting={submitting}
              error={submitError}
              submitLabel="Mettre à jour"
            />
          </div>
        )}
      </div>
    </MainLayout>
  );
}