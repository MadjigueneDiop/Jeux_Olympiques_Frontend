import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";

import MainLayout from "../../layouts/MainLayout";
import AthleteForm from "../../components/AthleteForm";
import { athleteApi } from "../../services/Athleteapi";

export default function CreateAthlete() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    setError(null);
    try {
      const res = await athleteApi.create(payload);
      navigate(`/athletes/${res.data._id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
  <h1 className="text-3xl font-bold text-[#1E3A8A] flex items-center gap-3">
    <UserPlus size={35} />
    Ajouter un athlète
  </h1>

  <p className="text-gray-500 mt-2">
    Enregistrer un nouveau participant aux Jeux Olympiques
  </p>
</div>
        <div className="bg-white shadow-md rounded-xl p-8">
          <AthleteForm
            onSubmit={handleSubmit}
            onCancel={() => navigate("/athletes")}
            submitting={submitting}
            error={error}
          />
        </div>
      </div>
    </MainLayout>
  );
}