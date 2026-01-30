import { useAuth } from '../context/AuthContext';
import { FiLogOut, FiCheckSquare } from 'react-icons/fi';

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <FiCheckSquare className="text-3xl text-blue-600" />
          <h1 className="text-2xl font-bold text-gray-800">Todo App</h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm text-gray-600">Welcome back,</p>
            <p className="font-semibold text-gray-800">{user?.username}</p>
          </div>
          <button
            onClick={logout}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
          >
            <FiLogOut />
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
