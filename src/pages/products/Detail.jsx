import { NavLink, useParams } from "react-router";
import useFetch from "../../hooks/useFetch";
import { useEffect, useState } from "react";
import Infinity from "../../assets/images/Infinity.gif";

const Detail = () => {
  const { id } = useParams();
  const [stars, setStars] = useState(0);
  const [avgprice, setAvgprice] = useState(0);
  const [maxprice, setMaxprice] = useState(0);
  const [minprice, setMinprice] = useState(0);
  const [scrapingLoad, setScrapingLoad] = useState(false);
  const [scrapingData, setScrapingData] = useState(null);

  const {
    data: product,
    error,
    loading,
  } = useFetch("/product-offers", {
    asin: id,
    limit: "100",
    page: 1,
    country: "US",
  });

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const getScrapingData = async (query) => {
    setScrapingLoad(true);
    const response = await fetch(`${API_BASE_URL}/products?q=${query}`, {
      method: "GET",
    });

    const data = await response.json();
    setScrapingLoad(false);
    if (data.data) {
      setScrapingData(data.data);
    } else {
      setScrapingData(null);
    }
  };

  // calculate  avg price
  const calculateAvgPrice = (price, maxPrice) => {
    return (price + maxPrice) / 2;
  };

  const extractPrice = (priceStr) => {
    return parseFloat(priceStr.replace("$", ""));
  };

  const getPriceValue = (productOffers) => {
    const prices = productOffers.map((offer) =>
      extractPrice(offer.product_price)
    );

    const maxPrice = Math.max(...prices);
    const minPrice = Math.min(...prices);

    setAvgprice(calculateAvgPrice(minPrice, maxPrice).toFixed(2));
    setMaxprice(maxPrice);
    setMinprice(minPrice);
  };

  useEffect(() => {
    if (product) {
      setStars(
        product.data.product_star_rating
          ? Math.floor(product.data.product_star_rating)
          : 0
      );
      getPriceValue(product.data.product_offers);
      getScrapingData(product.data.product_title);
    }
  }, [product]);

  return (
    <div className="container py-[50px]">
      {loading ? (
        "loading..."
      ) : product ? (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-10">
            <div className="lg:col-span-1">
              <img
                src={product.data.product_photos[0]}
                alt={product.data.product_title}
                className="h-[400px] mx-auto object-cover"
              />
            </div>
            <div className="lg:col-span-1">
              <div className="">
                <h1 className="text-4xl font-semibold mb-8">
                  {product.data.product_title}
                </h1>
                <div className="flex items-center justify-start gap-5 mb-5">
                  <div className="flex items-center">
                    <div className="flex items-center space-x-1 rtl:space-x-reverse">
                      {[...Array(stars)].map((_, index) => (
                        <svg
                          key={`stars-${index}`}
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
                      {product.data.product_num_ratings} ratings
                    </span>
                  </div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="size-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
                    />
                  </svg>
                </div>
                <div className="space-x-6 mb-2">
                  <span className="font-semibold">
                    {product.data.product_price || "$0"}
                  </span>
                  {product.data.product_original_price ? (
                    <span className="text-gray-400 line-through">
                      {product.data.product_original_price}
                    </span>
                  ) : (
                    ""
                  )}
                  <a
                    href={product.data.product_url}
                    target="_blank"
                    className="underline text-sm text-gray-400"
                  >
                    Visit link
                  </a>
                  <span>{product.data.product_availability}</span>
                </div>
                <span className="text-sm text-gray-400 block mb-5">
                  {product.data.sales_volume}
                </span>
                <div className="grid grid-cols-2 gap-7 mb-10">
                  <div className="rounded-xl bg-gray-100 p-4 text-center shadow-lg">
                    <h6 className="text-sm mb-2">Current Price</h6>
                    <h6 className="text-lg font-bold">
                      {product.data.product_price || "$0"}
                    </h6>
                  </div>
                  <div className="rounded-xl bg-gray-100 p-4 text-center shadow-lg">
                    <h6 className="text-sm mb-2">Average Price</h6>
                    <h6 className="text-lg font-bold">${avgprice}</h6>
                  </div>
                  <div className="rounded-xl bg-gray-100 p-4 text-center shadow-lg">
                    <h6 className="text-sm mb-2">Highest Price</h6>
                    <h6 className="text-lg font-bold">${maxprice}</h6>
                  </div>
                  <div className="rounded-xl bg-gray-100 p-4 text-center shadow-lg">
                    <h6 className="text-sm mb-2">Lowest Price</h6>
                    <h6 className="text-lg font-bold">${minprice}</h6>
                  </div>
                </div>
                <NavLink
                  to={product.data.product_url}
                  className="btn btn-primary w-full text-center rounded-2xl"
                >
                  Track
                </NavLink>
              </div>
            </div>
          </div>
          <div className="mb-10">
            <h3 className="text-3xl font-semibold mb-8">Product Description</h3>
            <div
              dangerouslySetInnerHTML={{
                __html: product.data.product_description,
              }}
            />
            <ul className="list-disc list-inside mt-5 leading-8">
              {product.data.about_product.map((el) => (
                <li>{el}</li>
              ))}
            </ul>
          </div>
          <div className="mb-10">
            <h3 className="text-xl font-semibold mb-8">Price Compare</h3>
            {scrapingLoad ? (
              <div className="text-center">
                <img src={Infinity} alt="Infinity" className="w-16 mx-auto" />
              </div>
            ) : (
              <>
                <table className="w-full border text-sm text-left rtl:text-right text-gray-500">
                  <thead className="text-xs text-gray-700 uppercase bg-gray-50 ">
                    <tr>
                      <th className="px-6 py-3">Name</th>
                      <th className="px-6 py-3">Link</th>
                      <th className="px-6 py-3">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scrapingData ? (
                      scrapingData.map((el, index) => (
                        <tr
                          key={`com-${index}`}
                          className="bg-white border-b  border-gray-200"
                        >
                          <td className="px-6 py-4">{el.title}</td>
                          <td className="px-6 py-4">{el.price}</td>
                          <td className="px-6 py-4">
                            <a href={el.link} target="_blank">
                              Visit Link
                            </a>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={3}> Not data. </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </>
            )}
          </div>
        </>
      ) : (
        <div className="text-center py-10">
          <span className="text-center w-full">
            You have exceeded the MONTHLY quota for Requests on your current
            plan, BASIC. Upgrade
          </span>
        </div>
      )}
    </div>
  );
};

export default Detail;
