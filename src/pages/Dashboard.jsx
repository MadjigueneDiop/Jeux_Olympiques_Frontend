import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

import {
  Users,
  Flag,
  Trophy,
  Medal,
} from "lucide-react";

export default function Dashboard() {
  const [stats, setStats] = useState({
    athletes: 0,
    pays: 0,
    epreuves: 0,
    medailles: 0,
  });

  const [classement, setClassement] = useState([]);
  const [medaillesParPays, setMedaillesParPays] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    chargerDashboard();
  }, []);

  const chargerDashboard = async () => {
    try {
      setLoading(true);

      const [
        athletesRes,
        paysRes,
        medaillesRes,
        classementRes,
        medaillesPaysRes,
        epreuvesRes,
      ] = await Promise.all([
        api.get("/dashboard/athletes-count"),
        api.get("/dashboard/pays-count"),
        api.get("/dashboard/medailles-count"),
        api.get("/dashboard/classement-points"),
        api.get("/dashboard/medailles-par-pays"),
        api.get("/dashboard/epreuves-count"),
      ]);

      console.log("Athlètes :", athletesRes.data);
      console.log("Pays :", paysRes.data);
      console.log("Médailles :", medaillesRes.data);
      console.log("Classement :", classementRes.data);
      console.log("Médailles par pays :", medaillesPaysRes.data);
      console.log("Épreuves :", epreuvesRes.data);

      setStats({
        athletes:
          athletesRes.data?.data?.totalAthletes || 0,

        pays:
          paysRes.data?.data?.totalPays ||
          paysRes.data?.data?.count ||
          0,

        epreuves:
          epreuvesRes.data?.data?.totalEpreuves || 0,

        medailles:
          medaillesRes.data?.data?.total ||
          medaillesRes.data?.data?.totalMedailles ||
          0,
      });

      setClassement(
        Array.isArray(classementRes.data?.data)
          ? classementRes.data.data
          : []
      );

      setMedaillesParPays(
        Array.isArray(medaillesPaysRes.data?.data)
          ? medaillesPaysRes.data.data
          : []
      );
    } catch (error) {
      console.error(
        "Erreur lors du chargement du dashboard :",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  const cards = [
    {
      title: "Total Athlètes",
      value: stats.athletes,
      icon: <Users size={35} />,
    },
    {
      title: "Pays participants",
      value: stats.pays,
      icon: <Flag size={35} />,
    },
    {
      title: "Épreuves",
      value: stats.epreuves,
      icon: <Trophy size={35} />,
    },
    {
      title: "Médailles",
      value: stats.medailles,
      icon: <Medal size={35} />,
    },
  ];

  if (loading) {
    return (
      <MainLayout>
        <div className="text-center mt-10 text-xl">
          Chargement...
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-[#1E3A8A]">
          Tableau de bord
        </h1>

        <p className="text-gray-500 mt-2">
          Gestion des Jeux Olympiques
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className="
              bg-white
              rounded-xl
              shadow-md
              p-6
              flex
              items-center
              justify-between
              border-l-4
              border-[#1E3A8A]
            "
          >
            <div>
              <h2 className="text-gray-500 text-sm">
                {card.title}
              </h2>

              <p className="text-4xl font-bold text-[#1E3A8A] mt-3">
                {card.value}
              </p>
            </div>

            <div className="bg-blue-100 text-[#1E3A8A] p-4 rounded-full">
              {card.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 bg-white rounded-xl shadow p-6">
        <h2 className="text-2xl font-bold text-[#1E3A8A] mb-4">
          Classement par points
        </h2>

        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left p-2">Pays</th>
              <th className="text-center p-2">Points</th>
            </tr>
          </thead>

          <tbody>
            {classement.length > 0 ? (
              classement.map((pays, index) => (
                <tr key={index} className="border-b">
                  <td className="p-2">
                    {pays.nationalite}
                  </td>

                  <td className="text-center p-2">
                    {pays.points}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="2" className="text-center p-4">
                  Aucun classement disponible
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-10 bg-white rounded-xl shadow p-6">
        <h2 className="text-2xl font-bold text-[#1E3A8A] mb-4">
          Médailles par pays
        </h2>

        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left p-2">Pays</th>
              <th className="text-center p-2">Nombre</th>
            </tr>
          </thead>

          <tbody>
            {medaillesParPays.length > 0 ? (
              medaillesParPays.map((pays, index) => (
                <tr key={index} className="border-b">
                  <td className="p-2">
                    {pays.nationalite}
                  </td>

                  <td className="text-center p-2">
                    {pays.nombreMedaillés}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="2" className="text-center p-4">
                  Aucune médaille disponible
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </MainLayout>
  );
}