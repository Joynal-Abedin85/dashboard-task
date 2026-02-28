import { LayoutDashboard, ListTodo, Calendar, BarChart2, Users, Settings, HelpCircle, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
const Sidebar = () => {
    const navigate = useNavigate(); // for redirecting after logout

  const handleLogout = () => {
    // 1. Remove token or user data from storage
    localStorage.removeItem("token"); // or whatever key you use
    sessionStorage.removeItem("user");

    // 2. Optional: Clear any global state or context here

    // 3. Redirect to login page
    navigate("/"); 
  };


  return (
    <div className="w-64 h-screen bg-white p-6 flex flex-col justify-between shadow">

      <div>

        {/* Logo */}

        <div className="flex items-center gap-2 mb-10">

          <div className="w-8 h-8 bg-green-600 rounded-full"></div>

          <h1 className="font-bold text-lg">
            Donezo
          </h1>

        </div>


        {/* MENU */}

        <p className="text-gray-400 text-xs mb-3">MENU</p>

        <ul className="space-y-3">

          <li className="flex items-center gap-3 text-green-600 font-medium">
            <LayoutDashboard size={18}/>
            Dashboard
          </li>

          <li className="flex items-center gap-3 text-gray-500">
            <ListTodo size={18}/>
            Tasks
          </li>

          <li className="flex items-center gap-3 text-gray-500">
            <Calendar size={18}/>
            Calendar
          </li>

          <li className="flex items-center gap-3 text-gray-500">
            <BarChart2 size={18}/>
            Analytics
          </li>

          <li className="flex items-center gap-3 text-gray-500">
            <Users size={18}/>
            Team
          </li>

        </ul>


        {/* GENERAL */}

        <p className="text-gray-400 text-xs mt-8 mb-3">GENERAL</p>

        <ul className="space-y-3">

          <li className="flex items-center gap-3 text-gray-500">
            <Settings size={18}/>
            Settings
          </li>

          <li className="flex items-center gap-3 text-gray-500">
            <HelpCircle size={18}/>
            Help
          </li>

    <li 
      className="flex items-center gap-3 text-gray-500 cursor-pointer hover:text-red-500"
      onClick={handleLogout}
    >
      <LogOut size={18}/>
      Logout
    </li>

        </ul>

      </div>


      {/* Download Card */}

      <div className="bg-green-900 text-white rounded-xl p-4">

        <p className="text-sm mb-3">
          Download our Mobile App
        </p>

        <button className="bg-green-600 w-full py-2 rounded">
          Download
        </button>

      </div>

    </div>
  );
};

export default Sidebar;