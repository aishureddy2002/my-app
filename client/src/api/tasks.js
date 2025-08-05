import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/tasks';

export const getTasks = async () => {
  const res = await axios.get(API);
  return res.data;
};

export const createTask = async (task) => {
  const res = await axios.post(API, task);
  return res.data;
};

export const updateTask = async (id, updated) => {
  const res = await axios.put(`${API}/${id}`, updated);
  return res.data;
};

export const deleteTask = async (id) => {
  const res = await axios.delete(`${API}/${id}`);
  return res.data;
};
