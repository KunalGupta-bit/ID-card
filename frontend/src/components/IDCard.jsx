import { useEffect, useState } from "react";
import API from "../api";

function IDCard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    API.get("/api/auth/idcard")
      .then((res) => setUser(res.data))
      .catch(() => alert("Login first"));
  }, []);

  if (!user) return <h3 className="text-center mt-6">Loading...</h3>;

  return (
    <div className="flex justify-center mt-10">
      <div className="w-96 bg-white rounded-2xl shadow-2xl overflow-hidden border">
        {/* Header */}
        <div className="bg-yellow-200 text-black text-center py-4">
          <h2 className="text-xl font-bold">ID CARD</h2>
        </div>

        {/* Body */}
        <div className="p-6 text-center">
          {user.photo && (
            <img
              src={user.photo}
              alt="profile"
              className="w-32 h-32 mx-auto mb-4 object-cover rounded-lg border-2 border-gray-300"
            />
          )}

          <h3 className="text-lg font-semibold">{user.name}</h3>
          <p className="text-gray-600">{user.email}</p>
        </div>

        {/* Footer */}
        <div className="bg-gray-100 text-center py-2 text-sm text-gray-500">
          Valid User
        </div>
      </div>
    </div>
  );
}

export default IDCard;
