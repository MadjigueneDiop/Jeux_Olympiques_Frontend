import api from "./api";

function rethrow(err) {
  const message = err.response?.data?.message || err.message;
  throw new Error(message);
}

export const disciplineApi = {
  list() {
    return api.get("/disciplines").then((res) => res.data.data).catch(rethrow);
  },
  get(id) {
    return api.get(`/disciplines/${id}`).then((res) => res.data).catch(rethrow);
  },
  create(data) {
    return api.post("/disciplines", data).then((res) => res.data).catch(rethrow);
  },
  updatePartial(id, data) {
    return api
      .patch(`/disciplines/${id}`, data)
      .then((res) => res.data)
      .catch(rethrow);
  },
  remove(id) {
    return api.delete(`/disciplines/${id}`).then(() => true).catch(rethrow);
  }
};