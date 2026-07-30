import api from "./api";

function rethrow(err) {
  const message = err.response?.data?.message || err.message;
  throw new Error(message);
}

function buildQueryParams(params = {}) {
  const cleaned = {};
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      cleaned[key] = value;
    }
  });
  return cleaned;
}

export const epreuveApi = {
  list(params) {
    return api
      .get("/epreuves", { params: buildQueryParams(params) })
      .then((res) => res.data.data)
      .catch(rethrow);
  },
  get(id) {
    return api.get(`/epreuves/${id}`).then((res) => res.data.data).catch(rethrow);
  },
  create(data) {
    return api.post("/epreuves", data).then((res) => res.data.data).catch(rethrow);
  },
  updatePartial(id, data) {
    return api
      .patch(`/epreuves/${id}`, data)
      .then((res) => res.data.data)
      .catch(rethrow);
  },
  remove(id) {
    return api.delete(`/epreuves/${id}`).then(() => true).catch(rethrow);
  }
};