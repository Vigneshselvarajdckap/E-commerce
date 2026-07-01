import { FiX, FiTrash2 } from "react-icons/fi";
import { useNotification } from "../context/NotificationContext";

const NotificationDrawer = ({ open, setOpen }: any) => {
  const { notifications, clearNotifications } = useNotification();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          onClick={() => setOpen(false)}
        />
      )}

      <div
        className={`fixed top-0 right-0 h-full w-[400px] bg-[#111111] border-l border-gray-800 z-50 p-6 transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white">Notifications</h2>
            <p className="text-gray-500 text-sm mt-1">
              {notifications.length} updates
            </p>
          </div>

          <button
            onClick={() => setOpen(false)}
            className="bg-[#1a1a1a] p-3 rounded-full hover:bg-red-500 transition"
          >
            <FiX />
          </button>
        </div>

        {notifications.length > 0 && (
          <button
            onClick={clearNotifications}
            className="mb-6 flex items-center gap-2 bg-red-500 px-4 py-2 rounded-xl"
          >
            <FiTrash2 />
            Clear All
          </button>
        )}

        <div className="space-y-4">
          {notifications.length === 0 ? (
            <p className="text-gray-400">No notifications yet.</p>
          ) : (
            notifications.map((note) => (
              <div
                key={note.id}
                className="bg-black border border-gray-800 p-4 rounded-2xl"
              >
                <p className="text-white">{note.message}</p>
                <p className="text-gray-500 text-sm mt-2">{note.time}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default NotificationDrawer;