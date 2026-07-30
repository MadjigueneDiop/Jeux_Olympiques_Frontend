// src/services/resultatApi.js
import api from "./api";

function cleanParams(params = {}) {
    const cleaned = {};
    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
            cleaned[key] = value;
        }
    });
    return cleaned;
}

export const resultatApi = {
    // GET /resultats?epreuve=<id>
    async list(filters = {}) {
        const res = await api.get("/resultats", { params: cleanParams(filters) });
        return res.data?.data ?? res.data;
    },

    // GET /resultats/:id
    async getById(id) {
        const res = await api.get(`/resultats/${id}`);
        return res.data?.data ?? res.data;
    },

    // POST /resultats
    // body attendu : { epreuve: <id>, athlete: <id>, rang: number, performance: string }
    // la médaille est calculée automatiquement par le hook pre('save') du modèle
    async create(resultat) {
        const res = await api.post("/resultats", resultat);
        return res.data?.data ?? res.data;
    },

    // PATCH /resultats/:id
    async patch(id, partialResultat) {
        const res = await api.patch(`/resultats/${id}`, partialResultat);
        return res.data?.data ?? res.data;
    },

    // DELETE /resultats/:id
    async remove(id) {
        const res = await api.delete(`/resultats/${id}`);
        return res.data;
    },

    // GET /resultats/podium/:epreuveId (si la route est montée côté back)
    async getPodium(epreuveId) {
        const res = await api.get(`/resultats/podium/${epreuveId}`);
        return res.data?.data ?? res.data;
    },
};

export default resultatApi;