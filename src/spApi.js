import { API_URL } from "./config";
import * as mock from "./spMock";

const MOCK = import.meta.env.VITE_SP_MOCK === "true";

async function request(path, method = "GET", body) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
  } catch {
    throw new Error("No connection. Try again when you're online.");
  }
  let data = {};
  try { data = await response.json(); } catch { /* Empty or non-JSON error body */ }
  if (!response.ok) throw new Error(data.error || "Something went wrong. Try again.");
  return data;
}
const path = (code) => `/api/sp/requests/${encodeURIComponent(code)}`;

export const createRequest = (body) => MOCK ? mock.createRequest(body) : request("/api/sp/requests", "POST", body);
export const getRequest = (code) => MOCK ? mock.getRequest(code) : request(path(code));
export const selectPartner = (code, candidateId) => MOCK ? mock.selectPartner(code, candidateId) : request(`${path(code)}/select`, "POST", { candidateId });
export const acceptPartner = (code, candidateId) => MOCK ? mock.acceptPartner(code, candidateId) : request(`${path(code)}/accept`, "POST", { candidateId });
export const declinePartner = (code, candidateId) => MOCK ? mock.declinePartner(code, candidateId) : request(`${path(code)}/decline`, "POST", { candidateId });
export const leavePool = (code) => MOCK ? mock.leavePool(code) : request(`${path(code)}/leave`, "POST");
export const reportPartner = (code, candidateId, reason, note) => MOCK ? mock.reportPartner(code, candidateId, reason, note) : request(`${path(code)}/report`, "POST", { candidateId, reason, ...(note?.trim() ? { note: note.trim() } : {}) });
