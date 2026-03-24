import iwatch from "../../assets/images/iwatch.png";

import { Swiper, SwiperSlide } from "swiper/react";

export const HomePage = () => {
  const array = [1, 2, 3, 4, 5];
  return (
    <Swiper
      spaceBetween={50}
      slidesPerView={1}
      autoplay={{ delay: 2500 }}
      pagination={{ clickable: true }}
      loop={true}
    >
      {array.map((element, index) => (
        <SwiperSlide key={index} className="border overflow-hidden rounded-3xl">
          <img className="" src={iwatch} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};
