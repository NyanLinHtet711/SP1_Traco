import { NavLink } from "react-router";

export const Product = ({ item }) => {
  const stars = Math.floor(item.product_star_rating);

  return (
    <div className="w-full h-full max-w-sm bg-white relative cursor-pointer hover:shadow-lg duration-500">
      <NavLink to={`/products/${item.asin}`} title={item.product_title}>
        <img
          className="rounded-t-lg"
          src={item.product_photo}
          alt={item.product_title}
        />
      </NavLink>
      <div className="px-3 py-4">
        <NavLink
          to={`/products/${item.asin}`}
          id={item.asin}
          className="block mb-3"
          title={item.product_title}
        >
          <h5 className="text-xl font-semibold tracking-tight text-gray-900">
            {item.product_title}
          </h5>
        </NavLink>
        <h6 className="text-red-500 text-lg mb-3">{item.product_price}</h6>
        <div className="flex items-center mt-2.5">
          <div className="flex items-center space-x-1 rtl:space-x-reverse">
            {[...Array(stars)].map((_, index) => (
              <svg
                key={index}
                className="w-4 h-4 text-yellow-300"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 22 20"
              >
                <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
              </svg>
            ))}
          </div>
          <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded ms-3">
            {item.product_star_rating}
          </span>
        </div>
      </div>
    </div>
  );
};
