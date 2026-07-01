const LoadingSkeleton = () => {
  return (
    <div className="bg-blackmin-h-screen px-6 py-10">
      <div className="max-w-7xl mx-auto">
        {/* Hero Skeleton */}
        <div className="grid md:grid-cols-2 gap-10 mb-16">
          <div className=" rounded-3xl h-[400px] shimmer" />

          <div className="space-y-5">
            <div className="h-8  rounded-xl w-40 shimmer" />
            <div className="h-16  rounded-xl w-full shimmer" />
            <div className="h-6  rounded-xl w-32 shimmer" />
            <div className="h-24  rounded-xl w-full shimmer" />
            <div className="h-14  rounded-xl w-48 shimmer" />
          </div>
        </div>

        {/* Products Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className=" rounded-2xl overflow-hidden border border-gray-800"
            >
              <div className="w-full h-64 bg-[#232323] shimmer" />

              <div className="p-5 space-y-4">
                <div className="h-6 bg-[#232323] rounded shimmer" />
                <div className="h-5 w-24 bg-[#232323] rounded shimmer" />
                <div className="h-12 bg-[#232323] rounded-xl shimmer" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoadingSkeleton;