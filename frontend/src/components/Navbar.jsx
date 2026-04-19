function Navbar({ setPage, handleLogout, isLoggedIn }) {
  return (
    <div className="flex flex-wrap items-center justify-between bg-yellow-400 px-6 py-3 shadow-md">
      
      {/* Title */}
      <h1 className="text-xl font-bold">ID Card App</h1>

      {/* Buttons */}
      <div className="flex gap-3 mt-2 sm:mt-0">

        {!isLoggedIn && (
          <>
            <button
              onClick={() => setPage("register")}
              className="px-4 py-2 bg-yellow-500 rounded-lg hover:bg-yellow-600 transition"
            >
              Register
            </button>

            <button
              onClick={() => setPage("login")}
              className="px-4 py-2 bg-yellow-500 rounded-lg hover:bg-yellow-600 transition"
            >
              Login
            </button>
          </>
        )}

        {isLoggedIn && (
          <>
            <button
              onClick={() => setPage("idcard")}
              className="px-4 py-2 bg-yellow-500 rounded-lg hover:bg-yellow-600 transition"
            >
              ID Card
            </button>

            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              Logout
            </button>
          </>
        )}

      </div>
    </div>
  );
}

export default Navbar;