import { useEffect, useState, useCallback } from "react";
import MainLayout from "../../layouts/MainLayout";
import ResultatTable from "../../components/ResultatTable";
import { Plus, X } from "lucide-react";
import resultatApi from "../../services/Resultatapi";
import { athleteApi } from "../../services/Athleteapi";
import { epreuveApi } from "../../services/Epreuveapi";

const emptyForm = {
    athlete: "",
    epreuve: "",
    rang: "",
    performance: "",
};

function toArray(data) {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.items)) return data.items;
    if (Array.isArray(data?.data)) return data.data;
    if (Array.isArray(data?.results)) return data.results;
    return [];
}

export default function Resultats() {
    const [openModal, setOpenModal] = useState(false);

    const [resultats, setResultats] = useState([]);
    const [athletes, setAthletes] = useState([]);
    const [epreuves, setEpreuves] = useState([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);

    const [filterEpreuve, setFilterEpreuve] = useState("");
    const [form, setForm] = useState(emptyForm);

    const fetchResultats = useCallback((epreuveId = "") => {
        setLoading(true);
        setError(null);
        resultatApi
            .list(epreuveId ? { epreuve: epreuveId } : {})
            .then((data) => setResultats(toArray(data)))
            .catch((err) => {
                setResultats([]);
                setError(err.response?.data?.message || err.message);
            })
            .finally(() => setLoading(false));
    }, []);
    useEffect(() => {
        fetchResultats();

        athleteApi
            .list()
            .then((data) => setAthletes(toArray(data)))
            .catch((err) => {
                setAthletes([]);
                setError(err.response?.data?.message || err.message);
            });

        epreuveApi
            .list()
            .then((data) => setEpreuves(toArray(data)))
            .catch((err) => {
                setEpreuves([]);
                setError(err.response?.data?.message || err.message);
            });
    }, [fetchResultats]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleFilterChange = (e) => {
        const value = e.target.value;
        setFilterEpreuve(value);
        fetchResultats(value);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Supprimer définitivement ce résultat ?")) return;
        try {
            await resultatApi.remove(id);
            setResultats((prev) => prev.filter((r) => (r._id || r.id) !== id));
        } catch (err) {
            setError(err.response?.data?.message || err.message);
        }
    };

    const ajouterResultat = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError(null);
        try {
            const created = await resultatApi.create({
                ...form,
                rang: Number(form.rang),
            });
            setResultats((prev) => [...prev, created]);
            setForm(emptyForm);
            setOpenModal(false);
        } catch (err) {
            setError(err.response?.data?.message || err.message);
        } finally {
            setSaving(false);
        }
    };

    return (
        <MainLayout>
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-4xl font-bold text-[#1E3A8A] flex items-center gap-3">
                        Gestion des résultats
                    </h1>
                    <p className="text-gray-500 mt-2">
                        Enregistrer les performances et attribuer automatiquement les
                        médailles
                    </p>
                </div>

                <button
                    onClick={() => setOpenModal(true)}
                    className="bg-[#1E3A8A] text-white px-5 py-3 rounded-lg flex gap-2"
                >
                    <Plus />
                    Ajouter résultat
                </button>
            </div>

            {error && (
                <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg p-4 mb-6">
                    {error}
                </div>
            )}
            <div className="bg-white rounded-xl shadow p-6 mb-6">
                <label className="font-medium text-gray-700 block mb-2">
                    Filtrer par épreuve
                </label>
                <select
                    value={filterEpreuve}
                    onChange={handleFilterChange}
                    className="w-full md:w-1/3 border p-3 rounded-lg"
                >
                    <option value="">Toutes les épreuves</option>
                    {epreuves.map((ep) => (
                        <option key={ep._id} value={ep._id}>
                            {ep.nom}
                        </option>
                    ))}
                </select>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
                <ResultatTable
                    resultats={resultats}
                    loading={loading}
                    onDelete={handleDelete}
                />
            </div>
            {openModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white p-8 rounded-xl w-full max-w-xl">
                        <div className="flex justify-between mb-5">
                            <h2 className="text-2xl font-bold text-[#1E3A8A]">
                                Ajouter résultat
                            </h2>
                            <button
                                onClick={() => {
                                    setOpenModal(false);
                                    setForm(emptyForm);
                                }}
                            >
                                <X />
                            </button>
                        </div>

                        <form onSubmit={ajouterResultat} className="space-y-4">
                            <select
                                name="athlete"
                                value={form.athlete}
                                onChange={handleChange}
                                required
                                className="w-full border p-3 rounded"
                            >
                                <option value="">Choisir un athlète</option>
                                {athletes.map((a) => (
                                    <option key={a._id || a.id} value={a._id || a.id}>
                                        {a.prenom} {a.nom}
                                    </option>
                                ))}
                            </select>

                            <select
                                name="epreuve"
                                value={form.epreuve}
                                onChange={handleChange}
                                required
                                className="w-full border p-3 rounded"
                            >
                                <option value="">Choisir une épreuve</option>
                                {epreuves.map((ep) => (
                                    <option key={ep._id} value={ep._id}>
                                        {ep.nom}
                                    </option>
                                ))}
                            </select>

                            <input
                                name="performance"
                                placeholder="Performance (ex: 9.58s, 8.90m)"
                                value={form.performance}
                                onChange={handleChange}
                                className="w-full border p-3 rounded"
                            />

                            <select
                                name="rang"
                                value={form.rang}
                                onChange={handleChange}
                                required
                                className="w-full border p-3 rounded"
                            >
                                <option value="">Classement</option>
                                <option value="1">1er</option>
                                <option value="2">2ème</option>
                                <option value="3">3ème</option>
                                <option value="4">4ème</option>
                                <option value="5">5ème</option>
                            </select>

                            <button
                                type="submit"
                                disabled={saving}
                                className="bg-[#1E3A8A] text-white w-full py-3 rounded disabled:opacity-60"
                            >
                                {saving ? "Enregistrement..." : "Enregistrer"}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </MainLayout>
    );
}