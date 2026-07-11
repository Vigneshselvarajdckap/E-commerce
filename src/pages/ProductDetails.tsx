import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  where,
} from "firebase/firestore";
import toast from "react-hot-toast";

import { db } from "../firebase";
import { useCart } from "../context/CartContext";
import ReviewSection from "../components/ReviewSection";
import ProductCard from "../components/ProductCard";

type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  badge?: string;
  description?: string;
  image: string;
  images?: string[];
  stock?: number;
};

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [selectedImage, setSelectedImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

useEffect(() => {
  const fetchProductDetails = async () => {
    if (!id) {
      setError("Product ID is missing");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");
      setProduct(null);
      setRelatedProducts([]);

      let productData: Product | null = null;

      // 1. First try using Firestore document ID
      const productRef = doc(db, "products", id);
      const productSnapshot = await getDoc(productRef);

      if (productSnapshot.exists()) {
        productData = {
          id: productSnapshot.id,
          ...(productSnapshot.data() as Omit<Product, "id">),
        };
      }

      // 2. If document ID does not match, search using custom "id" field
      if (!productData) {
        const numericId = Number(id);

        const productQuery = query(
          collection(db, "products"),
          where(
            "id",
            "==",
            Number.isNaN(numericId) ? id : numericId
          ),
          limit(1)
        );

        const querySnapshot = await getDocs(productQuery);

        if (!querySnapshot.empty) {
          const matchedDocument = querySnapshot.docs[0];

          productData = {
            id: matchedDocument.id,
            ...(matchedDocument.data() as Omit<Product, "id">),
          };
        }
      }

      if (!productData) {
        setError("Product not found");
        return;
      }

      setProduct(productData);

      const firstImage =
        productData.images?.[0] || productData.image || "";

      setSelectedImage(firstImage);

      if (productData.category) {
        const relatedQuery = query(
          collection(db, "products"),
          where("category", "==", productData.category),
          limit(6)
        );

        const relatedSnapshot = await getDocs(relatedQuery);

        const relatedData: Product[] = relatedSnapshot.docs
          .map((relatedDocument) => ({
            id: relatedDocument.id,
            ...(relatedDocument.data() as Omit<Product, "id">),
          }))
          .filter((item) => item.id !== productData?.id)
          .slice(0, 4);

        setRelatedProducts(relatedData);
      }
    } catch (fetchError) {
      console.error("Product fetch error:", fetchError);
      setError("Unable to load product details");
      toast.error("Unable to load product");
    } finally {
      setLoading(false);
    }
  };

  fetchProductDetails();
}, [id]);

  const handleAddToCart = () => {
    if (!product) return;

    addToCart(product);
    toast.success(`${product.name} added to cart`);
  };

  const handleBuyNow = () => {
    if (!product) return;

    addToCart(product);
    toast.success(`${product.name} added to cart`);
    navigate("/cart");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-gray-700 border-t-white" />

          <p className="mt-5 text-lg text-gray-400">
            Loading product...
          </p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-black px-6 text-center text-white">
        <h1 className="mb-4 text-3xl font-bold">
          Product Not Found
        </h1>

        <p className="mb-6 text-gray-400">
          {error || "The product you are looking for does not exist."}
        </p>

        <button
          type="button"
          onClick={() => navigate("/")}
          className="rounded-xl bg-white px-6 py-3 font-semibold text-black transition hover:bg-gray-200"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const galleryImages =
    product.images && product.images.length > 0
      ? product.images
      : product.image
        ? [product.image]
        : [];

  return (
    <main className="min-h-screen bg-black px-4 py-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Product images */}
          <section>
            <div className="overflow-hidden rounded-3xl border border-gray-800 bg-[#171717] p-4">
              {selectedImage ? (
                <img
                  src={selectedImage}
                  alt={product.name}
                  className="h-[420px] w-full rounded-2xl object-cover transition duration-500 hover:scale-105 sm:h-[500px]"
                />
              ) : (
                <div className="flex h-[420px] items-center justify-center rounded-2xl bg-gray-900 text-gray-500 sm:h-[500px]">
                  Image not available
                </div>
              )}
            </div>

            {galleryImages.length > 1 && (
              <div className="mt-4 flex flex-wrap gap-4">
                {galleryImages.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() => setSelectedImage(image)}
                    className={`overflow-hidden rounded-xl border-2 transition ${
                      selectedImage === image
                        ? "border-white"
                        : "border-gray-700 hover:border-gray-400"
                    }`}
                    aria-label={`View ${product.name} image ${index + 1}`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} preview ${index + 1}`}
                      className="h-20 w-20 object-cover sm:h-24 sm:w-24"
                    />
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* Product information */}
          <section className="lg:pt-6">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <p className="uppercase tracking-[4px] text-gray-500">
                Premium Product
              </p>

              {product.badge && (
                <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-black">
                  {product.badge}
                </span>
              )}
            </div>

            <h1 className="mb-6 text-4xl font-bold leading-tight sm:text-5xl">
              {product.name}
            </h1>

            <p className="mb-6 text-3xl font-semibold text-gray-200">
              ₹{Number(product.price).toLocaleString("en-IN")}
            </p>

            <p className="mb-8 max-w-xl leading-8 text-gray-400">
              {product.description ||
                "Experience premium quality and modern design with this product. Crafted for durability, comfort and style."}
            </p>

            {typeof product.stock === "number" && (
              <p
                className={`mb-6 font-semibold ${
                  product.stock > 0 ? "text-green-400" : "text-red-400"
                }`}
              >
                {product.stock > 0
                  ? `${product.stock} items available`
                  : "Out of stock"}
              </p>
            )}

            <div className="flex flex-col gap-4 sm:flex-row">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="rounded-xl bg-white px-8 py-4 font-semibold text-black transition hover:bg-gray-200 disabled:cursor-not-allowed disabled:bg-gray-700 disabled:text-gray-400"
              >
                Add to Cart
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className="rounded-xl border border-gray-600 px-8 py-4 font-semibold transition hover:border-white disabled:cursor-not-allowed disabled:border-gray-800 disabled:text-gray-600"
              >
                Buy Now
              </button>
            </div>
          </section>
        </div>

        {/* Review section */}
        <div className="mt-20">
          <ReviewSection />
        </div>

        {/* Related products */}
        <section className="mt-20">
          <h2 className="mb-8 text-3xl font-bold sm:text-4xl">
            Related Products
          </h2>

          {relatedProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                />
              ))}
            </div>
          ) : (
            <p className="text-gray-400">
              No related products available.
            </p>
          )}
        </section>
      </div>
    </main>
  );
};

export default ProductDetails;