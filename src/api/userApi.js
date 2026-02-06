import axios from "axios";

export const getUsers = () => axios.get("http://localhost:3001/users");
export const createUser = (user) => axios.post("http://localhost:3001/users", user);
export const updateUser = (id, user) => axios.put(`${"http://localhost:3001/users"}/${id}`, user);
export const deleteUser = (id) => axios.delete(`${"http://localhost:3001/users"}/${id}`);
