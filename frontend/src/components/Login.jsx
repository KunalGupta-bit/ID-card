import { useState } from "react";
import API from "../api";

function Login({ setIsLoggedIn, setPage }) {

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const submit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/api/auth/login", form);
      alert("Login Success");
      setIsLoggedIn(true);
      setPage("idcard");
    } catch (err) {
      console.log(err.response?.data); // 
      alert("Login Failed");
    }
  };

  return (
    <form
      onSubmit={submit}
      className="max-w-md mx-auto mt-6 bg-white p-6 rounded-xl shadow-lg"
    >
      <h2 className="text-2xl font-bold mb-4 text-center text-yellow-500">
        Login
      </h2>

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

      <button className="w-full bg-yellow-500 text-black py-2 rounded-lg hover:bg-yellow-600 transition">
        Login
      </button>
    </form>
  );
}

export default Login;