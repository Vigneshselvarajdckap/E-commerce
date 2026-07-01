import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase";
import toast from "react-hot-toast";
import { FiArrowLeft } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const statusList = [
  "Order Placed",
  "Packed",
  "Shipped",
  "Delivered",
];

const AdminOrders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "orders"),
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setOrders(data);
      }
    );

    return () => unsubscribe();
  }, []);

  const updateStatus = async (
    id: string,
    status: string
  ) => {
    await updateDoc(doc(db, "orders", id), {
      status,
    });

    toast.success("Order status updated");
  };

  return (
    <div className="bg-black min-h-screen text-white px-6 py-12">
      <div className="max-w-7xl mx-auto">

        <div className="flex items-center gap-4 mb-10">

          <button
            onClick={() => navigate("/admin")}
            className="w-12 h-12 rounded-xl bg-[#171717] border border-gray-700 flex items-center justify-center"
          >
            <FiArrowLeft />
          </button>

          <div>
            <h1 className="text-4xl font-bold">
              Manage Orders
            </h1>

            <p className="text-gray-400">
              View and update customer orders
            </p>
          </div>

        </div>

        <div className="space-y-6">

          {orders.map((order) => (

            <div
              key={order.id}
              className="bg-[#171717] border border-gray-800 rounded-3xl p-6"
            >

              <div className="flex justify-between">

                <div>

                  <h2 className="text-xl font-bold">
                    {order.customer?.name}
                  </h2>

                  <p className="text-gray-400">
                    {order.customer?.email}
                  </p>

                  <p className="mt-2">
                    Total :
                    <span className="font-bold">
                      ₹ {order.total}
                    </span>
                  </p>

                </div>

                <div>

                  <select
                    value={order.status}
                    onChange={(e) =>
                      updateStatus(
                        order.id,
                        e.target.value
                      )
                    }
                    className="bg-black border border-gray-700 rounded-xl px-4 py-3"
                  >
                    {statusList.map((status) => (
                      <option
                        key={status}
                        value={status}
                      >
                        {status}
                      </option>
                    ))}
                  </select>

                </div>

              </div>

              <div className="mt-6">

                {order.items?.map((item: any) => (

                  <div
                    key={item.id}
                    className="flex justify-between border-b border-gray-800 py-3"
                  >

                    <div className="flex items-center gap-4">

                      <img
                        src={item.image}
                        className="w-16 h-16 rounded-xl object-cover"
                      />

                      <div>

                        <h3>{item.name}</h3>

                        <p className="text-gray-400">
                          Qty : {item.quantity}
                        </p>

                      </div>

                    </div>

                    <h3>
                      ₹ {item.price}
                    </h3>

                  </div>

                ))}

              </div>

            </div>

          ))}

        </div>

      </div>
    </div>
  );
};

export default AdminOrders;