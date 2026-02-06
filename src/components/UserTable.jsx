import { FiEdit2, FiTrash2, FiUsers } from "react-icons/fi";

export default function UserTable({ users, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-800 flex items-center gap-2">
          <FiUsers />
          Users
        </h2>
        <span className="text-sm text-gray-500">
          Total: {users.length}
        </span>
      </div>

      {users.length === 0 ? (
        <div className="text-center py-10 text-gray-500">
          <p className="text-lg">No users found</p>
          <p className="text-sm mt-1">Start by adding a new user above</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-3">Name</th>
                <th className="pb-3">Email</th>
                <th className="pb-3">Phone</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr
                  key={user.id}
                  className="border-b last:border-none hover:bg-gray-50 transition"
                >
                  <td className="py-4 font-medium text-gray-800">
                    {user.firstName} {user.lastName}
                  </td>
                  <td className="py-4 text-gray-600">{user.email}</td>
                  <td className="py-4 text-gray-600">{user.phone}</td>
                  <td className="py-4 text-right space-x-3">
                    <button
                      onClick={() => onEdit(user)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg
                                 text-xs font-medium bg-yellow-400 hover:bg-yellow-500
                                 text-white transition"
                    >
                      <FiEdit2 />
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(user.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg
                                 text-xs font-medium bg-red-500 hover:bg-red-600
                                 text-white transition"
                    >
                      <FiTrash2 />
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}
    </div>
  );
}
