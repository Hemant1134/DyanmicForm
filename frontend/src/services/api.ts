import axios from "axios";

const API_URL = "http://localhost:5000/api";

// Forms
export const getForms = () => axios.get(`${API_URL}/forms`);
export const createForm = (data: any) => axios.post(`${API_URL}/forms`, data);
export const updateForm = (id: string, data: any) => axios.put(`${API_URL}/forms/${id}`, data);
export const deleteForm = (id: string) => axios.delete(`${API_URL}/forms/${id}`);
export const getForm = (id: string) => axios.get(`${API_URL}/forms/${id}`);

// Submissions
export const submitFormResponse = (formId: string, answer: any) =>
  axios.post(`${API_URL}/forms/${formId}/submit`, { answer });
export const getSubmissions = (formId: string) =>
  axios.get(`${API_URL}/forms/${formId}/submissions`);
