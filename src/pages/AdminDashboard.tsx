import { useEffect, useState } from "react";
import {
  FiBox,
  FiShoppingBag,
  FiDollarSign,
  FiUsers,
  FiPackage,
  FiArrowLeft,
} from "react-icons/fi";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Link, useNavigate } from "react-router-dom";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [orders, setOrders] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    const unsubOrders = onSnapshot(collection(db, "orders"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setOrders(data);
    });

    const unsubProducts = onSnapshot(collection(db, "products"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setProducts(data);
    });

    const unsubUsers = onSnapshot(collection(db, "users"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setUsers(data);
    });

    return () => {
      unsubOrders();
      unsubProducts();
      unsubUsers();
    };
  }, []);

  const totalRevenue = orders.reduce(
    (sum: number, order: any) => sum + Number(order.total || 0),
    0
  );

  const totalOrders = orders.length;
  const totalProducts = products.length;
  const totalUsers = users.length;

  const placedOrders = orders.filter(
    (order: any) => order.status === "Order Placed"
  ).length;

  const packedOrders = orders.filter(
    (order: any) => order.status === "Packed"
  ).length;

  const shippedOrders = orders.filter(
    (order: any) => order.status === "Shipped"
  ).length;

  const deliveredOrders = orders.filter(
    (order: any) => order.status === "Delivered"
  ).length;

  const chartData = orders.map((order: any) => ({
    name: order.id.slice(-4),
    revenue: Number(order.total || 0),
  }));

  const cards = [
    {
      title: "Total Revenue",
      value: `₹ ${totalRevenue}`,
      icon: <FiDollarSign />,
    },
    {
      title: "Total Orders",
      value: totalOrders,
      icon: <FiShoppingBag />,
    },
    {
      title: "Total Products",
      value: totalProducts,
      icon: <FiBox />,
    },
    {
      title: "Customers",
      value: totalUsers,
      icon: <FiUsers />,
    },
  ];

  return (
    <div className="bg-black min-h-screen text-white px-6 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/")}
              className="w-12 h-12 rounded-xl bg-[#171717] border border-gray-700 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
            >
              <FiArrowLeft size={22} />
            </button>

            <div>
              <h1 className="text-4xl font-bold">Admin Dashboard</h1>
              <p className="text-gray-400 mt-1">
                Live store, products and orders overview
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mb-10">
          <Link
            to="/admin/products"
            className="bg-white text-black px-6 py-4 rounded-2xl font-bold flex items-center gap-3 hover:scale-105 transition"
          >
            <FiPackage size={22} />
            Manage Products
          </Link>

          <Link
            to="/admin/orders"
            className="bg-[#171717] border border-gray-700 text-white px-6 py-4 rounded-2xl font-bold flex items-center gap-3 hover:border-white transition"
          >
            Manage Orders
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-[#171717] border border-gray-800 rounded-2xl p-6 hover:border-gray-600 transition"
            >
              <div className="text-3xl mb-4">{card.icon}</div>
              <p className="text-gray-400">{card.title}</p>
              <h2 className="text-3xl font-bold mt-2">{card.value}</h2>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="bg-[#171717] border border-gray-800 rounded-2xl p-6">
            <p className="text-gray-400">Order Placed</p>
            <h2 className="text-3xl font-bold mt-2">{placedOrders}</h2>
          </div>

          <div className="bg-[#171717] border border-gray-800 rounded-2xl p-6">
            <p className="text-gray-400">Packed</p>
            <h2 className="text-3xl font-bold mt-2">{packedOrders}</h2>
          </div>

          <div className="bg-[#171717] border border-gray-800 rounded-2xl p-6">
            <p className="text-gray-400">Shipped</p>
            <h2 className="text-3xl font-bold mt-2">{shippedOrders}</h2>
          </div>

          <div className="bg-[#171717] border border-gray-800 rounded-2xl p-6">
            <p className="text-gray-400">Delivered</p>
            <h2 className="text-3xl font-bold mt-2">{deliveredOrders}</h2>
          </div>
        </div>

        <div className="bg-[#171717] border border-gray-800 rounded-2xl p-6 mb-12">
          <h2 className="text-2xl font-bold mb-6">Sales Overview</h2>

          {orders.length === 0 ? (
            <p className="text-gray-400">No sales data yet.</p>
          ) : (
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="name" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#111111",
                      border: "1px solid #374151",
                      color: "#ffffff",
                    }}
                  />
                  <Bar dataKey="revenue" fill="#ffffff" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="bg-[#171717] border border-gray-800 rounded-2xl p-6">
          <h2 className="text-2xl font-bold mb-6">Recent Orders</h2>

          {orders.length === 0 ? (
            <p className="text-gray-400">No orders yet.</p>
          ) : (
            <div className="space-y-4">
              {orders.slice(0, 5).map((order: any) => (
                <div
                  key={order.id}
                  className="flex justify-between border-b border-gray-800 pb-3"
                >
                  <div>
                    <h3 className="font-bold">{order.id}</h3>
                    <p className="text-gray-400">
                      {order.customer?.name || "Customer"} • {order.date}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="font-bold">₹ {order.total}</p>
                    <p className="text-green-400">{order.status}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;