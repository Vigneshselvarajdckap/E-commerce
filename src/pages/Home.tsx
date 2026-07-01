import ProductCard from "../components/ProductCard";
import { useEffect, useState } from "react";
import { useSearch } from "../context/SearchContext";
import QuickViewModal from "../components/QuickViewModal";
import LoadingSkeleton from "../components/LoadingSkeleton";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  badge?: string;
  image: string;
  images?: string[];
  stock?: number;
};

const Home = () => {
  const categories = ["All", "Accessories", "Fashion", "Electronics"];

  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOption, setSortOption] = useState("");
  const [localSearch, setLocalSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [openQuickView, setOpenQuickView] = useState(false);
  const [loading, setLoading] = useState(true);

  const { searchTerm } = useSearch();

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "products"),
      (snapshot) => {
        const productsData = snapshot.docs.map((doc) => {
          const data = doc.data();

          return {
            id: doc.id,
            name: data.name || "",
            price: Number(data.price) || 0,
            category: data.category || "Accessories",
            badge: data.badge || "",
            image: data.image || "",
            images: data.images || [data.image || ""],
            stock: Number(data.stock) || 0,
          };
        });

        setProducts(productsData);
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching products:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  let filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    const globalMatch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const localMatch = product.name
      .toLowerCase()
      .includes(localSearch.toLowerCase());

    return matchesCategory && globalMatch && localMatch;
  });

  if (sortOption === "low") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  }

  if (sortOption === "high") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  }

  const handleQuickView = (product: Product) => {
    setSelectedProduct(product);
    setOpenQuickView(true);
  };

  if (loading) {
    return <LoadingSkeleton />;
  }

  return (
    <div className="bg-black min-h-screen text-white">
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gray-400 uppercase tracking-[5px] mb-4">
              Premium Collection
            </p>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Elevate Your
              <span className="text-gray-400"> Style</span>
            </h1>

            <p className="text-gray-500 mt-6 text-lg leading-8">
              Discover curated premium products designed for modern lifestyle.
            </p>

            <button
              onClick={() =>
                document.getElementById("products")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="mt-8 bg-white text-black px-8 py-4 rounded-xl font-semibold hover:scale-105 transition"
            >
              Shop Collection
            </button>
          </div>

          <div className="relative bg-[#171717] h-[450px] rounded-3xl border border-gray-800 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop"
              alt="Premium Collection"
              className="w-full h-full object-cover opacity-80 hover:scale-105 transition duration-700"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

            <div className="absolute bottom-8 left-8">
              <p className="text-gray-300 uppercase tracking-[4px] text-sm">
                New Arrival
              </p>
              <h2 className="text-4xl font-bold mt-2">
                Luxury Essentials
              </h2>
              <p className="text-gray-400 mt-2">
                Premium picks for modern lifestyle
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
          <h2 className="text-4xl font-bold">Featured Products</h2>

          <div className="flex gap-4 flex-col md:flex-row">
            <input
              type="text"
              placeholder="Search products..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="bg-[#171717] px-4 py-3 rounded-xl border border-gray-700 outline-none"
            />

            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="bg-[#171717] px-4 py-3 rounded-xl border border-gray-700 outline-none"
            >
              <option value="">Sort By</option>
              <option value="low">Low to High</option>
              <option value="high">High to Low</option>
            </select>
          </div>
        </div>

        <div className="flex gap-4 flex-wrap mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-xl border transition ${selectedCategory === category
                ? "bg-white text-black"
                : "bg-[#171717] border-gray-700"
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={handleQuickView}
              />
            ))
          ) : (
            <p className="text-gray-500 col-span-full text-center text-lg">
              No products found
            </p>
          )}
        </div>
      </section>

      {selectedProduct && (
        <QuickViewModal
          product={selectedProduct}
          open={openQuickView}
          setOpen={setOpenQuickView}
        />
      )}
    </div>
  );
};

export default Home;