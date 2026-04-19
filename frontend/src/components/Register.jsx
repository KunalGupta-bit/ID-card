import { useState } from "react";
import API from "../api";

function Register() {
  const [form, setForm] = useState({});
  const [photo, setPhoto] = useState(null);

  const submit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", form.name);
    data.append("email", form.email);
    data.append("password", form.password);
    data.append("photo", photo);

    try {
      await API.post("/api/auth/register", data);
      alert("Registered Successfully");
    } catch (err) {
      alert("Error");
    }
  };

  return (
    <form
      onSubmit={submit}
      className="max-w-md mx-auto mt-6 bg-white p-6 rounded-xl shadow-lg"
    >
      <h2 className="text-2xl font-bold mb-4 text-center text-yellow-500">
        Register
      </h2>

      <input
        className="w-full mb-3 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
        placeholder="Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        className="w-full mb-3 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <input
        type="password"
        className="w-full mb-3 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
        placeholder="Password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      {/* 🔥 Custom File Upload */}
      <label className="flex flex-col items-center justify-center w-full p-4 mb-3 border-2 border-dashed border-yellow-400 rounded-lg cursor-pointer hover:bg-yellow-50 transition">
        <span className="text-sm text-gray-600">
          {photo ? photo.name : "Click to upload photo"}
        </span>
        <input
          type="file"
          className="hidden"
          onChange={(e) => setPhoto(e.target.files[0])}
        />
      </label>

      <button className="w-full bg-yellow-500 text-black py-2 rounded-lg hover:bg-yellow-600 transition">
        Register
      </button>
    </form>
  );
}

export default Register;