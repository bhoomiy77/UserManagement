import { useState } from "react";
import { userFormConfig } from "../config/userFormConfig";
import { FiUser, FiMail, FiPhone, FiEdit, FiPlus } from "react-icons/fi";

const iconMap = {
  firstName: <FiUser />,
  lastName: <FiUser />,
  email: <FiMail />,
  phone: <FiPhone />,
};

export default function UserForm({ formData, setFormData, onSubmit, editId }) {
  const [errors, setErrors] = useState({}); // ✅ error state

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });

    // ✅ error clear while typing
    setErrors((prev) => ({ ...prev, [e.target.name]: false }));
  };

  // ✅ validation (NO UI change)
  const handleSubmitClick = () => {
    const newErrors = {};

    userFormConfig.forEach((field) => {
      if (field.required && !formData[field.name]?.trim()) {
        newErrors[field.name] = true;
      }
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    onSubmit();
  };

  return (
    <div className="backdrop-blur-xl bg-white/70 border border-white/40 rounded-2xl shadow-xl p-8">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
        {editId ? <FiEdit /> : <FiPlus />}
        {editId ? "Edit User" : "Add New User"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {userFormConfig.map((field) => (
          <div key={field.name}>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              {field.label}
            </label>

            {/* ✅ field is used ONLY inside map */}
            <div
              className={`flex items-center gap-3 rounded-xl px-4 py-3 transition
                ${
                  errors[field.name]
                    ? "border border-red-500"
                    : "border border-gray-300 focus-within:ring-2 focus-within:ring-indigo-500"
                }
              `}
            >
              <span className="text-gray-400">
                {iconMap[field.name]}
              </span>

              <input
                type="text"
                name={field.name}
                value={formData[field.name] || ""}
                onChange={handleChange}
                placeholder={`Enter ${field.label}`}
                className="w-full outline-none text-sm bg-transparent"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-end">
        <button
          onClick={handleSubmitClick}
          className="flex items-center gap-2 px-8 py-3 rounded-xl text-white font-medium
                     bg-gradient-to-r from-indigo-600 to-blue-600
                     hover:from-indigo-700 hover:to-blue-700
                     shadow-lg hover:shadow-xl transition-all"
        >
          {editId ? <FiEdit /> : <FiPlus />}
          {editId ? "Update User" : "Create User"}
        </button>
      </div>
    </div>
  );
}
