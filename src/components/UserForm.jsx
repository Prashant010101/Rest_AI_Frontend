// src/components/UserForm.jsx
import { useState, useEffect } from "react";

export default function UserForm({ onSave, userToEdit, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    phone_number: '',
    role: 'customer',
  });

  useEffect(() => {
    if (userToEdit) {
      setFormData({
        ...userToEdit,
        password: '',
        password_confirmation: '',
      });
    }
  }, [userToEdit]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <input
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        required
        className="w-full px-5 py-3 border border-amber-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-amber-300 transition placeholder-amber-400"
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
        className="w-full px-5 py-3 border border-amber-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-amber-300 transition placeholder-amber-400"
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        required={!userToEdit} // required only if creating new user
        className="w-full px-5 py-3 border border-amber-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-amber-300 transition placeholder-amber-400"
      />
      <input
        name="password_confirmation"
        type="password"
        placeholder="Confirm Password"
        value={formData.password_confirmation}
        onChange={handleChange}
        required={!userToEdit} // required only if creating new user
        className="w-full px-5 py-3 border border-amber-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-amber-300 transition placeholder-amber-400"
      />
      <input
        name="phone_number"
        placeholder="Phone Number"
        value={formData.phone_number}
        onChange={handleChange}
        className="w-full px-5 py-3 border border-amber-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-amber-300 transition placeholder-amber-400"
      />
      <select
        name="role"
        onChange={handleChange}
        value={formData.role}
        className="w-full px-5 py-3 border border-amber-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-amber-300 transition text-amber-800"
      >
        <option value="customer">Customer</option>
        <option value="merchant">Merchant</option>
        <option value="admin">Admin</option>
      </select>
      <div className="flex space-x-4">
        <button
          type="submit"
          className="flex-1 py-3 bg-amber-600 text-white rounded-xl font-semibold hover:bg-amber-700 transition"
        >
          {userToEdit ? "Update" : "Register"}
        </button>
        {userToEdit && (
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-3 bg-gray-300 text-gray-800 rounded-xl font-semibold hover:bg-gray-400 transition"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
