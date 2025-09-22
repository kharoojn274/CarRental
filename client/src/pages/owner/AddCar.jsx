import React, { useState } from "react";
import Title from "../../components/owner/Title";
import { assets } from "../../assets/assets";

const AddCar = () => {
  const [image, setImage] = useState(null);
  const [car, setCar] = useState({
    brand: "",
    model: "",
    year: 0,
    pricePerDay: 0,
    category: "",
    transmission: "",
    fuel_type: "",
    seating_capacity: 0,
    location: "",
    description: "",
  });

  const onSubmitHandler = async (e) => {
    e.preventDefault();
  };
  return (
    <div className="px-4 pt-10 md:px-10 flex-1">
      <Title
        title="Add New Car"
        subTitle="Fill in details to list a new car for booking, including pricing, availability, and car specifications."
      ></Title>
      <form
        className="flex flex-col gap-5 text-gray-500 text-sm mt-6 max-w-xl"
        onSubmit={onSubmitHandler}
      >
        {/* car image */}

        <div className="flex flex-wrap items-center gap-2 w-full">
          <label htmlFor="car-image">
            <input accept="image/*" type="file" id="car-image" hidden />
            <img
              className="h-14 rounded cursor-pointer"
              src={image ? URL.createObjectURL(image) : assets.upload_icon}
              alt="uploadArea"
              onChange={(e) => setImage(e.target.files[0])}
            />
            <input accept="image/*" type="file" id="car-image" hidden />
          </label>
          <p className="text-sm text-gray-500 ">Upload a picture of your car</p>
        </div>

        {/* car brand and model */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col w-full">
            <label>Brand</label>
            <input
              type="text"
              placeholder="e.g. BMW, Mercedes, Audi..."
              className="outline-none  py-2 px-3 mt-1  border border-bordorColor rounded-md"
              required
              value={car.brand}
              onChange={(e) => setCar(...car, { brand: e.target.value })}
            />
          </div>
          <div className="flex flex-col w-full">
            <label>Model</label>
            <input
              type="text"
              placeholder="100"
              className="outline-none  py-2 px-3 mt-1  border border-bordorColor rounded-md"
              required
              value={car.pricePerDay}
              onChange={(e) => setCar(...car, { pricePerDay: e.target.value })}
            />
          </div>
        </div>

        {/* car year price category */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex flex-col w-full">
            <label>Year</label>
            <input
              type="text"
              placeholder="2025"
              className="outline-none  py-2 px-3 mt-1  border border-bordorColor rounded-md"
              required
              value={car.year}
              onChange={(e) => setCar(...car, { year: e.target.value })}
            />
          </div>
          <div className="flex flex-col w-full">
            <label>Daily Price ($)</label>
            <input
              type="text"
              placeholder="e.g. X5, E-Class, M4..."
              className="outline-none  py-2 px-3 mt-1  border border-bordorColor rounded-md"
              required
              value={car.model}
              onChange={(e) => setCar(...car, { model: e.target.value })}
            />
          </div>
          <div className="flex flex-col w-full">
            <label>Category</label>
            <input
              type="text"
              placeholder="Sedan"
              className="outline-none  py-2 px-3 mt-1  border border-bordorColor rounded-md"
              required
              value={car.category}
              onChange={(e) => setCar(...car, { model: e.category.value })}
            />
          </div>
        </div>
        {/* Transmission year and fuel type */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex flex-col w-full">
            <label>Transmission</label>
            <input
              type="text"
              placeholder="Automatic"
              className="outline-none  py-2 px-3 mt-1  border border-bordorColor rounded-md"
              required
              value={car.transmission}
              onChange={(e) => setCar(...car, { transmission: e.target.value })}
            />
          </div>
          <div className="flex flex-col w-full">
            <label>Fuel Type</label>
            <input
              type="text"
              placeholder="Disel"
              className="outline-none  py-2 px-3 mt-1  border border-bordorColor rounded-md"
              required
              value={car.fuel_type}
              onChange={(e) => setCar(...car, { fuel_type: e.target.value })}
            />
          </div>
          <div className="flex flex-col w-full">
            <label>Seating Capacity</label>
            <input
              type="text"
              placeholder="5"
              className="outline-none  py-2 px-3 mt-1  border border-bordorColor rounded-md"
              required
              value={car.seating_capacity}
              onChange={(e) =>
                setCar(...car, { seating_capacity: e.category.value })
              }
            />
          </div>
        </div>

        {/* Location */}
        <div className="flex flex-col w-full">
          <label>Location</label>
          <input
            type="text"
            placeholder="eg. San Francisco, CA"
            className="outline-none  py-2 px-3 mt-1  border border-bordorColor rounded-md"
            required
            value={car.location}
            onChange={(e) => setCar(...car, { location: e.category.value })}
          />
        </div>

        {/* description */}

        <div className="flex flex-col gap-1 ">
          <label>Description</label>
          <textarea
            id="Describe your car, its condition, and any notable details..."
            rows={4}
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 resize-none"
            placeholder="Type here"
          ></textarea>
        </div>

        <button className="flex items-center gap-2 px-4 py-2.5 mt-4 bg-primary text-white rounded-md font-medium w-max cursor-pointer">
          <img src={assets.tick_icon} alt="" />
          List Your Car
        </button>
      </form>
    </div>
  );
};

export default AddCar;
