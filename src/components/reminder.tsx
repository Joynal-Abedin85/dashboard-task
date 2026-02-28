import { FiVideo } from "react-icons/fi";

export default function Reminders() {
  return (
    <div className="bg-white p-6 text-xl rounded-xl shadow-[0px_10px_30px_rgba(0,0,0,0.06)]">
      <h3 className="font-semibold mb-4">Reminders</h3>

      <h4 className="font-semibold text-green-900 text-2xl">
        Meeting with Arc Company
      </h4>

      <p className="text-sm text-gray-500">Time : 02:00 pm - 04:00 pm</p>

      <button className="  w-full flex cursor-pointer items-center mt-9 justify-center gap-2 py-3 bg-gradient-to-t from-green-700 to-green-900 text-white rounded-full">
        <FiVideo className="w-6 h-6" />
        Start Meeting
      </button>
    </div>
  );
}
