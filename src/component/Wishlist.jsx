import { useWishlist } from "../context/WishlistContext";

const Wishlist = () => {
  const { wishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center text-gray-400">
        Wishlist is empty
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white p-4 sm:p-6">
      <h1 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">
        My Wishlist
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {wishlist.map((item) => (
          <div
            key={item.id}
            className="
              border border-gray-700 rounded-lg
              p-3 bg-[#0b0b0b]
              flex flex-col
            "
          >
            {/* IMAGE */}
            <div className="flex items-center justify-center h-[130px] sm:h-[160px] mb-3">
              <img
                src={item.img}
                alt={item.name}
                className="h-full object-contain"
              />
            </div>

            {/* INFO */}
            <div className="flex justify-between items-start text-sm">
              <div className="pr-2">
                <p className="leading-tight">{item.name}</p>
                <p className="text-xs text-gray-400">
                  SKU: {item.sku}
                </p>
              </div>

              <p className="font-semibold mt-1 sm:mt-3">
                ₹{item.price}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;