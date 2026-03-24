import axios from "axios";
import { Product as ProductCard } from "../components/Card/Product";
import useFetch from "../hooks/useFetch";
import { useEffect } from "react";
// import bestsellers from "../assets/products.json";

const Trending = () => {
  const {
    data: bestsellers,
    error,
    loading,
  } = useFetch("/best-sellers", {
    category: "electronics/ref=zg_bs_electronics_sm",
    type: "BEST_SELLERS",
    page: 1,
    country: "US",
  });

  return (
    <>
      <div className="container py-[50px]">
        <h1 className="text-3xl font-semibold mb-10">Trending Products</h1>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="grid lg:grid-cols-4 gap-8">
            {bestsellers != null ? (
              bestsellers.data.best_sellers.map((product) => (
                <div className="" key={product.asin}>
                  <ProductCard item={product} />
                </div>
              ))
            ) : (
              <div className="col-span-full">
                <span className="text-center w-full">
                  You have exceeded the MONTHLY quota for Requests on your
                  current plan, BASIC. Upgrade
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default Trending;
