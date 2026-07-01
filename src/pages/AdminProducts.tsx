import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  onSnapshot,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase";
import toast from "react-hot-toast";
import {
  FiTrash2,
  FiPlus,
  FiArrowLeft,
  FiEdit,
  FiSave,
  FiX,
  FiUploadCloud,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { uploadImage } from "../utils/uploadImage";

type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  badge: string;
  image: string;
  stock: number;
};

const AdminProducts = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState<Product[]>([]);
  const [editId, setEditId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "Accessories",
    badge: "New",
    image: "",
    stock: "",
  });

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const productsData = snapshot.docs.map((doc) => {
        const data = doc.data();

        return {
          id: doc.id,
          name: data.name || "",
          price: Number(data.price) || 0,
          category: data.category || "Accessories",
          badge: data.badge || "New",
          image: data.image || "",
          stock: Number(data.stock) || 0,
        };
      });

      setProducts(productsData);
    });

    return () => unsubscribe();
  }, []);

  const resetForm = () => {
    setFormData({
      name: "",
      price: "",
      category: "Accessories",
      badge: "New",
      image: "",
      stock: "",
    });

    setEditId(null);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    try {
      setUploading(true);

      const imageUrl = await uploadImage(file);

      setFormData({
        ...formData,
        image: imageUrl,
      });

      toast.success("Image uploaded successfully");
    } catch (error) {
      toast.error("Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const addProduct = async () => {
    if (!formData.name || !formData.price || !formData.image || !formData.stock) {
      toast.error("Please fill all fields");
      return;
    }

    await addDoc(collection(db, "products"), {
      name: formData.name,
      price: Number(formData.price),
      category: formData.category,
      badge: formData.badge,
      image: formData.image,
      images: [formData.image],
      stock: Number(formData.stock),
      createdAt: serverTimestamp(),
    });

    toast.success("Product added successfully");
    resetForm();
  };

  const startEdit = (product: Product) => {
    setEditId(product.id);

    setFormData({
      name: product.name,
      price: String(product.price),
      category: product.category,
      badge: product.badge,
      image: product.image,
      stock: String(product.stock),
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const updateProduct = async () => {
    if (!editId) return;

    if (!formData.name || !formData.price || !formData.image || !formData.stock) {
      toast.error("Please fill all fields");
      return;
    }

    await updateDoc(doc(db, "products", editId), {
      name: formData.name,
      price: Number(formData.price),
      category: formData.category,
      badge: formData.badge,
      image: formData.image,
      images: [formData.image],
      stock: Number(formData.stock),
      updatedAt: serverTimestamp(),
    });

    toast.success("Product updated successfully");
    resetForm();
  };

  const deleteProduct = async (id: string) => {
    await deleteDoc(doc(db, "products", id));
    toast.success("Product deleted");
  };

  return (
    <div className="bg-black min-h-screen text-white px-6 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-10">
          <button
            onClick={() => navigate("/admin")}
            className="w-12 h-12 rounded-xl bg-[#171717] border border-gray-700 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
          >
            <FiArrowLeft size={22} />
          </button>

          <div>
            <h1 className="text-4xl font-bold">Manage Products</h1>
            <p className="text-gray-400 mt-1">
              Add, edit and delete products
            </p>
          </div>
        </div>

        <div className="bg-[#171717] border border-gray-800 rounded-3xl p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6">
            {editId ? "Edit Product" : "Add New Product"}
          </h2>

          <div className="grid md:grid-cols-2 gap-5">
            <input
              type="text"
              placeholder="Product Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="bg-black border border-gray-700 p-4 rounded-xl outline-none"
            />

            <input
              type="number"
              placeholder="Price"
              value={formData.price}
              onChange={(e) =>
                setFormData({ ...formData, price: e.target.value })
              }
              className="bg-black border border-gray-700 p-4 rounded-xl outline-none"
            />

            <select
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              className="bg-black border border-gray-700 p-4 rounded-xl outline-none"
            >
              <option>Accessories</option>
              <option>Fashion</option>
              <option>Electronics</option>
            </select>

            <select
              value={formData.badge}
              onChange={(e) =>
                setFormData({ ...formData, badge: e.target.value })
              }
              className="bg-black border border-gray-700 p-4 rounded-xl outline-none"
            >
              <option>New</option>
              <option>Sale</option>
              <option>Best Seller</option>
            </select>

            <div className="md:col-span-2 bg-black border border-gray-700 rounded-2xl p-5">
              <h3 className="font-semibold mb-4">Product Image</h3>

              {formData.image ? (
                <img
                  src={formData.image}
                  alt="Preview"
                  className="w-full h-64 object-cover rounded-xl border border-gray-800 mb-5"
                />
              ) : (
                <div className="w-full h-64 rounded-xl border border-dashed border-gray-700 mb-5 flex items-center justify-center text-gray-500">
                  Image preview will appear here
                </div>
              )}

              <input
                type="text"
                placeholder="Paste Image URL"
                value={formData.image}
                onChange={(e) =>
                  setFormData({ ...formData, image: e.target.value })
                }
                className="w-full bg-[#171717] border border-gray-700 p-4 rounded-xl outline-none mb-4"
              />

              <div className="flex items-center gap-4 my-4">
                <div className="h-px bg-gray-700 flex-1" />
                <span className="text-gray-500 text-sm">OR</span>
                <div className="h-px bg-gray-700 flex-1" />
              </div>

              <label className="cursor-pointer border border-dashed border-gray-600 rounded-2xl p-6 flex flex-col items-center justify-center hover:border-white transition">
                <FiUploadCloud size={32} className="mb-3" />

                <span className="font-semibold">
                  {uploading ? "Uploading..." : "Choose Image"}
                </span>

                <p className="text-gray-500 text-sm mt-1">
                  Upload product image from your computer
                </p>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  disabled={uploading}
                />
              </label>
            </div>

            <input
              type="number"
              placeholder="Stock"
              value={formData.stock}
              onChange={(e) =>
                setFormData({ ...formData, stock: e.target.value })
              }
              className="bg-black border border-gray-700 p-4 rounded-xl outline-none"
            />
          </div>

          <div className="flex gap-4 mt-6">
            {editId ? (
              <>
                <button
                  onClick={updateProduct}
                  className="bg-white text-black px-6 py-4 rounded-xl font-bold flex items-center gap-2"
                >
                  <FiSave />
                  Update Product
                </button>

                <button
                  onClick={resetForm}
                  className="border border-gray-700 px-6 py-4 rounded-xl font-bold flex items-center gap-2 hover:border-white transition"
                >
                  <FiX />
                  Cancel
                </button>
              </>
            ) : (
              <button
                onClick={addProduct}
                className="bg-white text-black px-6 py-4 rounded-xl font-bold flex items-center gap-2"
              >
                <FiPlus />
                Add Product
              </button>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-[#171717] border border-gray-800 rounded-2xl overflow-hidden"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-56 object-cover"
              />

              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-bold">{product.name}</h3>
                  <span className="text-xs bg-white text-black px-3 py-1 rounded-full">
                    {product.badge}
                  </span>
                </div>

                <p className="text-gray-400 mt-1">₹ {product.price}</p>

                <p className="text-gray-500 text-sm mt-1">
                  {product.category} • Stock: {product.stock}
                </p>

                <div className="grid grid-cols-2 gap-3 mt-5">
                  <button
                    onClick={() => startEdit(product)}
                    className="bg-white text-black py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
                  >
                    <FiEdit />
                    Edit
                  </button>

                  <button
                    onClick={() => deleteProduct(product.id)}
                    className="bg-red-500 py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
                  >
                    <FiTrash2 />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminProducts;