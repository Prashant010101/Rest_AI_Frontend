import React, { useEffect, useState } from "react";
import api from "../../api";
import { Link, useNavigate } from "react-router-dom";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await api.get("/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        console.log("response:", response)
        const user = response.data
        setUser(user);
        localStorage.setItem("role", user.role)
      } catch (error) {
        setMessage("Failed to load profile.");
      }
    };
    fetchProfile();
  }, []);

  function setUserToLocalStorage(name){
    localStorage.setItem("UserName", name)
  }
  console.log("message: ", user)
  if (message)
    return <p className="text-center text-red-600 mt-10">{message}</p>;
  if (!user) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-md mx-auto mt-12 bg-white p-8 rounded-3xl shadow-lg">
      <h2 className="text-3xl font-semibold mb-6 text-center text-amber-700">
        Your Profile
      </h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-600">
            Name:
          </label>
          <p className="mt-1 text-lg font-semibold text-gray-800">
            {user.name}
          </p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600">
            Email:
          </label>
          <p className="mt-1 text-lg font-semibold text-gray-800">
            {user.email}
          </p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600">
            Phone Number:
          </label>
          <p className="mt-1 text-lg font-semibold text-gray-800">
            {user.phone_number || "Not provided"}
          </p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600">
            Role:
          </label>
          <p className="mt-1 text-lg font-semibold text-gray-800 capitalize">
            {user.role}
          </p>
        </div>
      </div>
      {/* Placeholder for future update form/UI */}
      <Link to="/profile-update">
        <button
          className="mt-8 w-full py-3 bg-amber-600 text-white rounded-xl font-semibold hover:bg-amber-700 transition"
          onClick={() => setUserToLocalStorage(user.name)}
        >
          Update Profile
        </button>
      </Link>
    </div>
  );
};

export default Profile;
