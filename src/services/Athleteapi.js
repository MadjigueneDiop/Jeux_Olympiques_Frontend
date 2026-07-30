import api from "./api";

export function buildQueryParams(params = {}) {
  const cleaned = {};
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      cleaned[key] = value;
    }
  });
  return cleaned;
}

function rethrow(err) {
  const message = err.response?.data?.message || err.message;
  throw new Error(message);
}

export const athleteApi = {
  list(params) {
    return api
      .get("/athletes", { params: buildQueryParams(params) })
      .then((res) => res.data)
      .catch(rethrow);
  },
  get(id) {
    return api.get(`/athletes/${id}`).then((res) => res.data).catch(rethrow);
  },
  create(data) {
    return api.post("/athletes", data).then((res) => res.data).catch(rethrow);
  },
  updatePartial(id, data) {
    return api
      .patch(`/athletes/${id}`, data)
      .then((res) => res.data)
      .catch(rethrow);
  },
  remove(id) {
    return api.delete(`/athletes/${id}`).then(() => true).catch(rethrow);
  }
};