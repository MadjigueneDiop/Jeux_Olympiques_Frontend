import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { User, MapPin, Trophy, Calendar, Ruler, Weight, VenusAndMars, Hash, ArrowLeft } from "lucide-react";

import MainLayout from "../../layouts/MainLayout";
import { athleteApi } from "../../services/Athleteapi";

const SEXE_LABEL = { M: "Masculin", F: "Féminin" };

function formatDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleDateString("fr-FR");
}

export default function AthleteDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [athlete, setAthlete] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    athleteApi
      .get(id)
      .then((res) => {
        if (!cancelled) setAthlete(res.data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-8">
        <button
          onClick={() => navigate("/athletes")}
          className="flex items-center gap-2 text-gray-500 hover:text-[#1E3A8A] mb-6"
        >
          <ArrowLeft size={18} />
          Retour à la liste
        </button>

        {loading && <p className="text-gray-400">Chargement de l'athlète…</p>}

        {!loading && error && (
          <p className="text-red-600">Athlète introuvable : {error}</p>
        )}

        {!loading && athlete && (
          <>
            <div className="flex items-center gap-5 mb-8">
              <div className="w-24 h-24 rounded-full bg-[#1E3A8A] text-white flex items-center justify-center">
                <User size={45} />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-[#1E3A8A]">
                  {athlete.prenom} {athlete.nom}
                </h1>
                <p className="text-gray-500">Profil complet de l'athlète</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <Info icon={<Hash />} label="Identifiant" value={athlete._id.slice(-6).toUpperCase()} />
              <Info icon={<MapPin />} label="Nationalité" value={athlete.nationalite || "—"} />
              <Info icon={<VenusAndMars />} label="Sexe" value={SEXE_LABEL[athlete.sexe] || athlete.sexe || "—"} />
              <Info icon={<Calendar />} label="Date de naissance" value={formatDate(athlete.dateNaissance)} />
              <Info icon={<Trophy />} label="Discipline" value={athlete.discipline?.nom || "—"} />
              <Info icon={<Ruler />} label="Taille" value={athlete.taille ? `${athlete.taille} m` : "—"} />
              <Info icon={<Weight />} label="Poids" value={athlete.poids ? `${athlete.poids} kg` : "—"} />
            </div>
          </>
        )}
      </div>
    </MainLayout>
  );
}

function Info({ icon, label, value }) {
  return (
    <div className="bg-gray-50 rounded-lg p-4 flex items-center gap-4">
      <div className="text-[#1E3A8A]">{icon}</div>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="font-semibold">{value}</p>
      </div>
    </div>
  );
}