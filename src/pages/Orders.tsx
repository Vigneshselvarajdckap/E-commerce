import { useEffect, useState } from "react";
import { FiChevronDown, FiDownload } from "react-icons/fi";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

const Orders = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const { user } = useAuth();

  const steps = ["Order Placed", "Packed", "Shipped", "Delivered"];

  const getStepIndex = (status: string) => {
    const index = steps.indexOf(status);
    return index === -1 ? 0 : index;
  };

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;

      try {
        const q = query(
          collection(db, "orders"),
          where("userId", "==", user.uid)
        );

        const snapshot = await getDocs(q);

        const ordersData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setOrders(ordersData);
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };

    fetchOrders();
  }, [user]);

  const downloadInvoice = (order: any) => {
    const doc = new jsPDF();

    doc.setFillColor(0, 0, 0);
    doc.rect(0, 0, 210, 30, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text("ShopSphere", 14, 20);

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(12);
    doc.text(`Invoice ID: ${order.id}`, 14, 45);
    doc.text(`Date: ${order.date || "-"}`, 14, 53);
    doc.text(`Status: ${order.status || "Order Placed"}`, 14, 61);

    doc.setFontSize(14);
    doc.text("Customer Details", 14, 78);

    doc.setFontSize(11);
    doc.text(`Name: ${order.customer?.name || "Customer"}`, 14, 88);
    doc.text(`Email: ${order.customer?.email || "-"}`, 14, 96);
    doc.text(`Address: ${order.customer?.address || "-"}`, 14, 104);
    doc.text(`Payment: ${order.customer?.payment || "COD"}`, 14, 112);

    autoTable(doc, {
      startY: 125,
      head: [["Product", "Qty", "Price", "Total"]],
      body: (order.items || []).map((item: any) => [
        item.name,
        item.quantity || 1,
        `Rs. ${item.price}`,
        `Rs. ${item.price * (item.quantity || 1)}`,
      ]),
    });

    const finalY = (doc as any).lastAutoTable.finalY + 15;

    doc.setFontSize(16);
    doc.text(`Grand Total: Rs. ${order.total || 0}`, 14, finalY);

    doc.setFontSize(10);
    doc.text("Thank you for shopping with ShopSphere.", 14, finalY + 20);

    doc.save(`${order.id}-invoice.pdf`);
  };

  return (
    <div className="bg-black min-h-screen text-white px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-10">My Orders</h1>

        {orders.length === 0 ? (
          <p className="text-gray-400">No orders found.</p>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => {
              const activeStepIndex = getStepIndex(
                order.status || "Order Placed"
              );

              return (
                <div
                  key={order.id}
                  onClick={() =>
                    setSelectedOrder(
                      selectedOrder === order.id ? null : order.id
                    )
                  }
                  className="bg-[#171717] border border-gray-800 rounded-2xl p-6 cursor-pointer hover:border-gray-600 transition"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-6">
                    <div className="flex items-center gap-5">
                      <img
                        src={
                          order.items?.[0]?.image ||
                          "https://via.placeholder.com/150"
                        }
                        alt={order.items?.[0]?.name || "Product"}
                        className="w-24 h-24 object-cover rounded-2xl border border-gray-800"
                      />

                      <div>
                        <p className="text-sm text-gray-500 mb-1">
                          Order #{order.id}
                        </p>

                        <h2 className="text-2xl font-bold">
                          {order.items?.[0]?.name || "Product"}
                        </h2>

                        <p className="text-gray-400 mt-1">
                          {order.date || "-"} • {order.items?.length || 0} item(s)
                        </p>

                        <p className="text-gray-500 text-sm mt-1">
                          Total: ₹ {order.total || 0}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-xl text-sm font-semibold">
                        {order.status || "Order Placed"}
                      </span>

                      <div className="w-10 h-10 rounded-full bg-black border border-gray-800 flex items-center justify-center">
                        <FiChevronDown
                          className={`transition duration-300 ${
                            selectedOrder === order.id ? "rotate-180" : ""
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  {selectedOrder === order.id && (
                    <>
                      <div className="space-y-3 mt-6 pt-6 border-t border-gray-800">
                        {(order.items || []).map((item: any) => (
                          <div
                            key={item.id}
                            className="flex justify-between border-b border-gray-800 pb-2"
                          >
                            <span>
                              {item.name} × {item.quantity || 1}
                            </span>
                            <span>
                              ₹ {item.price * (item.quantity || 1)}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-6 text-right">
                        <h3 className="text-2xl font-bold">
                          Total: ₹ {order.total || 0}
                        </h3>
                      </div>

                      <div className="mt-10 pt-8 border-t border-gray-800">
                        <h3 className="text-lg font-semibold mb-6">
                          Order Tracking
                        </h3>

                        <div className="flex justify-between relative">
                          {steps.map((step, index) => {
                            const active = index <= activeStepIndex;

                            return (
                              <div
                                key={step}
                                className="flex flex-col items-center flex-1 relative"
                              >
                                {index !== steps.length - 1 && (
                                  <div
                                    className={`absolute top-4 left-1/2 w-full h-1 ${
                                      index < activeStepIndex
                                        ? "bg-green-500"
                                        : "bg-gray-700"
                                    }`}
                                  />
                                )}

                                <div
                                  className={`w-8 h-8 rounded-full z-10 flex items-center justify-center border-2 ${
                                    active
                                      ? "bg-green-500 border-green-500"
                                      : "bg-[#171717] border-gray-600"
                                  }`}
                                >
                                  {active ? "✓" : ""}
                                </div>

                                <p
                                  className={`text-xs mt-3 text-center ${
                                    active ? "text-white" : "text-gray-500"
                                  }`}
                                >
                                  {step}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  )}

                  <div className="mt-8 flex justify-end">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        downloadInvoice(order);
                      }}
                      className="flex items-center gap-2 bg-white text-black px-5 py-3 rounded-xl font-semibold hover:scale-105 transition"
                    >
                      <FiDownload />
                      Download Invoice
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;