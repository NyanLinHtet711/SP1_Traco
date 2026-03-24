import { ProductRow } from "../../components/Card/ProductRow.jsx";
import { useEffect, useState, useRef } from "react";
import { useSearchParams } from "react-router";
import useFetch from "../../hooks/useFetch";

const Similler = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q");

  const formRef = useRef();

  const [filters, setFilters] = useState({
    query,
    page: 1,
    country: "US",
    sort_by: "NEWEST", // Fixed issue here
    product_condition: "NEW",
    is_prime: false,
    deals_and_discounts: "NONE",
    four_stars_and_up: true,
    category: "172282",
    min_price: "",
    max_price: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    setFilters({
      ...filters,
      sort_by: formRef.current["sort_by"].value,
      min_price: formRef.current["min_price"].value,
      max_price: formRef.current["max_price"].value,
    });
  };

  const {
    data: products,
    loading,
    error,
    refresh,
  } = useFetch("/search", filters);

  return (
    <>
      <div className="container py-[50px]">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-semibold">Available Products</h1>
        </div>

        <form ref={formRef} onSubmit={handleSubmit}>
          <div className="flex justify-center items-center gap-x-3 mb-10">
            <select name="sort_by" className="inputbox">
              <option value="NEWEST">Newest</option>
              <option value="LOWEST_PRICE">Price Low to High</option>
              <option value="HIGHEST_PRICE">Price High to Low</option>
              <option value="REVIEWS">Top Reviews</option>
              <option value="BEST_SELLERS">Best Sellers</option>
            </select>

            <input
              name="min_price"
              className="inputbox"
              placeholder="Min Price"
              type="number"
            />

            <input
              name="max_price"
              className="inputbox"
              placeholder="Max Price"
              type="number"
            />

            <button
              type="submit"
              className="btn btn-primary flex justify-center items-center gap-x-3 w-[100px]"
            >
              <svg
                width="20px"
                height="20px"
                className="fill-white"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 512 512"
              >
                <path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z" />
              </svg>
            </button>
          </div>
        </form>

        <div className="grid grid-cols-1 gap-5">
          {loading
            ? "Loading..."
            : products && products.data
            ? products.data.products.map((product) => (
                <div key={product.asin}>
                  <ProductRow item={product} />
                </div>
              ))
            : "No products found"}
        </div>
      </div>
    </>
  );
};

export default Similler;
