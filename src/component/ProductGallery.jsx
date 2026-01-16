import { BiHeart } from "react-icons/bi";

const ProductGallery = ({ product }) => {
  if (!product) return null;

  return (
    <section
      className="
        relative bg-[#0f0f0f] rounded-xl border border-[#4D4D33]
        p-4 sm:p-6
        flex flex-col sm:flex-row
        h-auto sm:h-[520px]
        gap-4
      "
    >
      {/* THUMBNAILS */}
      <div
        className="
          flex sm:flex-col
          gap-3
          order-2 sm:order-1
          justify-center sm:justify-start
        "
      >
        <button className="w-12 h-12 sm:w-10 sm:h-10 border border-white/40 rounded flex items-center justify-center">
          <img
            src={product.img}
            alt={product.name}
            className="object-contain max-h-full"
          />
        </button>

        <button className="w-12 h-12 sm:w-10 sm:h-10 bg-white rounded flex items-center justify-center">
          <img
            src={product.img}
            alt={product.name}
            className="object-contain max-h-full"
          />
        </button>
      </div>

      {/* MAIN IMAGE */}
      <div
        className="
          relative flex-1 flex items-center justify-center
          order-1 sm:order-2
        "
      >
        <img
          src={product.img}
          alt={product.name}
          className="
            w-[180px] sm:w-[260px] lg:w-[320px]
            object-contain
          "
        />
        <BiHeart
          className="
            absolute top-4 right-4
            text-white text-2xl
            hover:text-[#d6ff3f]
            cursor-pointer
          "
        />
      </div>
    </section>
  );
};

export default ProductGallery;