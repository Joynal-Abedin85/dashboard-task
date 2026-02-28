import { Search, Bell, Mail } from "lucide-react";

const Header = () => {

  return (
    <div className="flex items-center justify-between mb-6">

      {/* Search */}

      <div className="flex items-center bg-gray-100 px-4 py-2 rounded-lg w-96">

        <Search size={16} className="text-gray-400"/>

        <input
          type="text"
          placeholder="Search task"
          className="bg-transparent outline-none ml-2 w-full"
        />

      </div>


      {/* Right */}

      <div className="flex items-center gap-5">

        <Mail className="text-gray-500"/>

        <Bell className="text-gray-500"/>

        <div className="flex items-center gap-2">

          <img
          src="https://i.pravatar.cc/40"
          className="w-8 h-8 rounded-full"
          />

          <div>

            <p className="text-sm font-semibold">
              Totok Michael
            </p>

            <p className="text-xs text-gray-500">
              tmichael20@mail.com
            </p>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Header