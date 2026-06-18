import React, { useState } from "react";
import Header from "../homePage/Header/Header";
import Footer from "../homePage/Footer/Footer";
import Filters from "./Filters";
import CarCard from "./CarCard";
import { featuredCars } from "../../data/Data";

export default function CarPage() {
  const [filterState, setFilterState] = useState({
    search: "",
    brands: [],
    fuelTypes: [],
    priceMin: 0,
    priceMax: 200000,
  });

  const resetFilters = () => {
    setFilterState({
      search: "",
      brands: [],
      fuelTypes: [],
      priceMin: 0,
      priceMax: 200000,
    });
  };

  const filteredCars = featuredCars.filter((car) => {
    const searchMatch = car.name
      .toLowerCase()
      .includes(filterState.search.toLowerCase());

    const priceMatch =
      car.price >= filterState.priceMin && car.price <= filterState.priceMax;

    const brandMatch =
      filterState.brands.length === 0 || filterState.brands.includes(car.brand);

    return searchMatch && priceMatch && brandMatch;
  });

  return (
    <>
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <Filters
              filterState={filterState}
              setFilterState={setFilterState}
              resetFilters={resetFilters}
            />
          </div>

          <div className="lg:col-span-3 w-full">
            <CarCard cars={filteredCars} />
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
