import { Medal } from "lucide-react";

export default function MedalTable({ nations = [], loading = false }) {
    if (loading) {
        return (
            <div className="p-10 text-center text-gray-500">
                Chargement du classement...
            </div>
        );
    }

    if (!nations.length) {
        return (
            <div className="p-10 text-center text-gray-500">
                Aucune médaille attribuée pour le moment.
            </div>
        );
    }

    return (
        <table className="w-full border-collapse">
            <thead className="bg-yellow-200">
                <tr>
                    <th className="p-2">Pays</th>
                    <th className="p-2">
                        <Medal className="inline w-5 h-5 text-yellow-500" /> Or
                    </th>
                    <th className="p-2">
                        <Medal className="inline w-5 h-5 text-gray-400" /> Argent
                    </th>
                    <th className="p-2">
                        <Medal className="inline w-5 h-5 text-amber-700" /> Bronze
                    </th>
                    <th className="p-2">Total</th>
                </tr>
            </thead>

            <tbody>
                {nations.map((n) => (
                    <tr key={n.pays} className="text-center border-b">
                        <td className="p-4 text-left">{n.pays}</td>
                        <td>{n.or}</td>
                        <td>{n.argent}</td>
                        <td>{n.bronze}</td>
                        <td>{n.or + n.argent + n.bronze}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}