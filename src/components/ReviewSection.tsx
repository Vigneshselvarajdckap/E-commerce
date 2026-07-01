import { useState } from "react";
import { FiStar } from "react-icons/fi";
import toast from "react-hot-toast";

const ReviewSection = () => {
  const [reviews, setReviews] = useState([
    { name: "Vignesh", rating: 5, comment: "Excellent product!" },
    { name: "Arun", rating: 4, comment: "Worth the price." },
  ]);

  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const avgRating =
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  const addReview = () => {
    if (!name || !comment) {
      toast.error("Fill all fields");
      return;
    }

    setReviews([...reviews, { name, rating, comment }]);
    setName("");
    setComment("");
    setRating(5);

    toast.success("Review added");
  };

  return (
    <div className="mt-16 bg-[#171717] p-8 rounded-3xl border border-gray-800">
      <h2 className="text-3xl font-bold mb-4">Customer Reviews</h2>

      <div className="flex items-center gap-3 mb-8">
        <FiStar className="text-yellow-400 fill-yellow-400" size={24} />
        <span className="text-2xl font-bold">{avgRating.toFixed(1)}</span>
        <span className="text-gray-400">({reviews.length} Reviews)</span>
      </div>

      <div className="space-y-5 mb-10">
        {reviews.map((review, index) => (
          <div key={index} className="bg-blackp-5 rounded-2xl">
            <div className="flex justify-between mb-3">
              <h3 className="font-bold">{review.name}</h3>
              <span className="text-yellow-400">
                {"⭐".repeat(review.rating)}
              </span>
            </div>
            <p className="text-gray-400">{review.comment}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-blackborder border-gray-700 p-4 rounded-xl"
        />

        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="w-full bg-blackborder border-gray-700 p-4 rounded-xl"
        >
          <option value={5}>⭐⭐⭐⭐⭐</option>
          <option value={4}>⭐⭐⭐⭐</option>
          <option value={3}>⭐⭐⭐</option>
          <option value={2}>⭐⭐</option>
          <option value={1}>⭐</option>
        </select>

        <textarea
          placeholder="Write your review..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={4}
          className="w-full bg-blackborder border-gray-700 p-4 rounded-xl"
        />

        <button
          onClick={addReview}
          className="bg-white text-black px-8 py-3 rounded-xl font-bold"
        >
          Submit Review
        </button>
      </div>
    </div>
  );
};

export default ReviewSection;