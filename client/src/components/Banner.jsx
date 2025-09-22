import React from "react";
import { assets } from "../assets/assets";

const Banner = () => {
  return (
    <div className="flex flex-col md:flex-row md:items-start items-center justify-between px-8 min-md:pl-14 pt-10 bg-gradient-to-r from-[#0558FE] to-[#A9CFFF] max-w-7xl mx-3 md:mx-auto rounded-2xl overflow-hidden ">
      <div className="text-white">
        <h2 className="text-3xl font-medium ">Do You Own a Luxury Car.</h2>
        <p className="mt-2">
          Monetize your vehicle effortlessly by listing it on CarRental.
        </p>
        <p className="max-w-130">
          We take care of insurance, driver verification and secure payments -
          so you can earn passive income, stress-free.
        </p>

        <button
          type="button"
          aria-label="getStarted"
          className="bg-white hover:bg-slate-100 px-6 py-2 text-primary rounded-lg transition-all mt-4 cursor-pointer"
        >
          List your car
        </button>
      </div>

      <img
        className="max-h-50 mt-10"
        src={assets.banner_car_image}
        alt="excitedWomenImage"
      />
    </div>
  );
};

export default Banner;
