import { HomePage as HomePageSwiper } from "../components/Swiper/HomePage";
import { memo, useState } from "react";
import { Link, useNavigate } from "react-router";

const Index = () => {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search/?q=${encodeURIComponent(searchTerm)}`);
    }
  };

  return (
    <>
      <div className="container">
        <div className="grid grid-cols-1 py-[50px] gap-4 lg:grid-cols-2 lg:py-0 lg:min-h-[calc(100vh-70px)] lg:justify-center lg:items-center lg:gap-x-10">
          <div className="order-2 lg:order-1 lg:grid-cols-1">
            <div className="lg:mb-16">
              <h1 className="text-4xl leading-10 font-bold text-gray-800 mb-5">
                Best Online
                <br />
                <span className="text-red-500">Deals</span>
              </h1>
              <p className="mb-3">
                Find the best price across multiple <br /> platforms
              </p>
            </div>
            <form onSubmit={handleSearch}>
              <div className="flex flex-row items-center gap-x-5 mb-3 lg:mb-10">
                <input
                  type="text"
                  className="inputbox ps-5"
                  placeholder="Find product"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <div>
                  <button className="btn btn-primary"> Search </button>
                </div>
              </div>
            </form>
            <span>
              Check out{" "}
              <Link to="/trending">
                <b>Trending!</b>
              </Link>
            </span>
          </div>
          <div className="order-1 lg:order-2 lg:grid-cols-1">
            <HomePageSwiper />
          </div>
        </div>
      </div>
    </>
  );
};

export default Index;
