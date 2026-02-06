import { useEffect, useState } from "react";
import { getUsers, createUser, updateUser, deleteUser } from "../api/userApi";
import UserForm from "../components/UserForm";
import UserTable from "../components/UserTable";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({});
  const [editId, setEditId] = useState(null);

  const loadUsers = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  

  useEffect(() => {
    loadUsers();
  }, []);

 const handleSubmit = async () => {
  if (Object.keys(formData).length === 0) return;

  editId
    ? await updateUser(editId, formData)
    : await createUser(formData);

  setFormData({});
  setEditId(null);
  loadUsers();
};


  return (
  <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 py-12">
    <div className="max-w-5xl mx-auto px-4 space-y-10">

      <div className="text-center">
        <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">
          User Management
        </h1>
      </div>

      <UserForm
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        editId={editId}
      />

      <UserTable
        users={users}
        onEdit={(user) => {
          setFormData(user);
          setEditId(user.id);
        }}
        onDelete={async (id) => {
          await deleteUser(id);
          loadUsers();
        }}
      />

    </div>
  </div>
);
}