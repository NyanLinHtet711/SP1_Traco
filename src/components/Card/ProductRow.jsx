import { NavLink } from "react-router";
import iwatch from "../../assets/images/iwatch.png";

export const ProductRow = ({ item }) => {
  const stars = item.product_star_rating
    ? Math.floor(item.product_star_rating)
    : 0;

  return (
    <div className="flex flex-col px-4 py-5 items-center justify-between bg-gray-50 border border-gray-200 rounded-lg shadow md:flex-row md:max-w-full h-full">
      <div className="border rounded-lg p-5 bg-white">
        <img
          className="object-contain lg:h-[250px] lg:w-[250px] rounded-t-lg md:rounded-none md:rounded-s-lg"
          src={item.product_photo}
        />
      </div>
      <div className="flex flex-col lg:w-[calc(100%-200px)] h-full justify-between p-4 leading-normal">
        <h5 className="mb-5 text-2xl font-bold tracking-tight text-gray-900">
          {item.product_title}
        </h5>
        <div className="flex flex-col justify-between items-end gap-4">
          <div className="flex items-center justify-start gap-5">
            <div className="space-x-3 text-lg font-semibold">
              {item.product_original_price ? (
                <span className="font-semibold line-through">
                  {item.product_original_price}
                </span>
              ) : (
                ""
              )}
              <span className="text-gray-400">{item.product_price}</span>
            </div>
            <div className="flex items-center">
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
              <span className="text-gray-500 ms-3">
                {item.product_num_ratings} rating(s)
              </span>
            </div>
          </div>
          <small>{item.delivery}</small>
          <div>
            <NavLink
              to={`/products/${item.asin}`}
              className="btn btn-primary rounded-xl py-2"
            >
              Visit
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};
