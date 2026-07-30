import { useEffect, useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import MedalTable from "../../components/MedalTable";
import { Medal } from "lucide-react";
import { resultatApi } from "../../services/Resultatapi";

function toArray(data) {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.items)) return data.items;
    if (Array.isArray(data?.data)) return data.data;
    if (Array.isArray(data?.results)) return data.results;
    return [];
}

function buildNationsRanking(resultats) {
    const parPays = {};

    resultats.forEach((r) => {
        const pays = r.athlete?.nationalite;
        if (!pays) return;

        if (!parPays[pays]) {
            parPays[pays] = { pays, or: 0, argent: 0, bronze: 0 };
        }

        if (r.medaille === "Or") parPays[pays].or += 1;
        else if (r.medaille === "Argent") parPays[pays].argent += 1;
        else if (r.medaille === "Bronze") parPays[pays].bronze += 1;
    });

    return Object.values(parPays).sort((a, b) => {
        if (b.or !== a.or) return b.or - a.or;
        if (b.argent !== a.argent) return b.argent - a.argent;
        return b.bronze - a.bronze;
    });
}

export default function Medals() {
    const [nations, setNations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        setError(null);

        resultatApi
            .list()
            .then((data) => {
                const resultats = toArray(data);
                setNations(buildNationsRanking(resultats));
            })
            .catch((err) => {
                setNations([]);
                setError(err.message);
            })
            .finally(() => setLoading(false));
    }, []);

    const totalOr = nations.reduce((sum, n) => sum + n.or, 0);
    const totalArgent = nations.reduce((sum, n) => sum + n.argent, 0);
    const totalBronze = nations.reduce((sum, n) => sum + n.bronze, 0);

    return (
        <MainLayout>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-4xl font-bold text-[#1E3A8A] flex items-center gap-3">
                        Classement des médailles
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Suivre les performances des pays participants
                    </p>
                </div>

            </div>

            {error && (
                <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg p-4 mb-6">
                    {error}
                </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white shadow-md rounded-xl p-5 border-l-4 border-yellow-400 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500">Médailles d'or</p>
                        <h2 className="text-3xl font-bold text-yellow-500">{totalOr}</h2>
                    </div>
                    <Medal size={32} className="text-yellow-500" />
                </div>

                <div className="bg-white shadow-md rounded-xl p-5 border-l-4 border-gray-400 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500">Médailles d'argent</p>
                        <h2 className="text-3xl font-bold text-gray-600">{totalArgent}</h2>
                    </div>
                    <Medal size={32} className="text-gray-500" />
                </div>

                <div className="bg-white shadow-md rounded-xl p-5 border-l-4 border-orange-500 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500">Médailles de bronze</p>
                        <h2 className="text-3xl font-bold text-orange-600">{totalBronze}</h2>
                    </div>
                    <Medal size={32} className="text-orange-600" />
                </div>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
                <MedalTable nations={nations} loading={loading} />
            </div>
        </MainLayout>
    );
}