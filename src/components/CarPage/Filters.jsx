import { SlidersHorizontal, Search, Check, X } from "lucide-react";
import { BRANDS_LIST } from "../../data/Data";

export default function Filters({
  filterState,
  setFilterState,
  resetFilters,
  t,
}) {
  const fuelTypesList = [
    "Gasoline",
    "Diesel",
    "Plug-in Hybrid",
    "Hybrid",
    "LPG",
    "Electric",
    "Hydrogen",
  ];

  const HISTOGRAM_BARS = [
    12, 18, 25, 45, 60, 52, 48, 55, 38, 30, 24, 18, 12, 8, 14, 26, 32, 22, 10,
    6,
  ];

  const handlePriceMinChange = (val) => {
    const num = parseInt(val.replace(/\D/g, "")) || 0;
    setFilterState((prev) => ({ ...prev, priceMin: num }));
  };

  const handlePriceMaxChange = (val) => {
    const num = parseInt(val.replace(/\D/g, "")) || 70000;
    setFilterState((prev) => ({ ...prev, priceMax: num }));
  };

  const toggleFuelType = (type) => {
    setFilterState((prev) => {
      const active = prev.fuelTypes.includes(type);

      return {
        ...prev,
        fuelTypes: active
          ? prev.fuelTypes.filter((t) => t !== type)
          : [...prev.fuelTypes, type],
      };
    });
  };

  const toggleBrand = (brandName) => {
    setFilterState((prev) => {
      const active = prev.brands.includes(brandName);

      return {
        ...prev,
        brands: active
          ? prev.brands.filter((b) => b !== brandName)
          : [...prev.brands, brandName],
      };
    });
  };

  const hasActiveFilters =
    filterState.search ||
    filterState.fuelTypes.length > 0 ||
    filterState.brands.length > 0 ||
    filterState.priceMin > 20000 ||
    filterState.priceMax < 60000;

  return (
    <aside className="lg:col-span-3 space-y-6 sm:space-y-8 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm self-start font-sans">
      {/* Header filters */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-4">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 bg-gray-50 rounded-lg">
            <SlidersHorizontal className="h-4.5 w-4.5 text-gray-800" />
          </div>
          <h2 className="font-sans font-bold text-lg text-gray-900">Filters</h2>
        </div>
        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="text-[10px] font-bold text-gray-400 hover:text-rose-500 uppercase tracking-wider flex items-center space-x-1 cursor-pointer"
          >
            <span>Reset</span>
            <X className="h-3 w-3" />
          </button>
        )}
      </div>

      {/* 1. Interactive Search string field */}
      <div className="space-y-2.5">
        <label className="text-[11px] font-extrabold text-gray-400 uppercase tracking-widest block font-mono">
          Search
        </label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            value={filterState.search}
            onChange={(e) =>
              setFilterState((prev) => ({ ...prev, search: e.target.value }))
            }
            placeholder="Search by model name..."
            className="w-full bg-slate-50 border border-gray-150 focus:border-black rounded-xl pl-9 pr-3.5 py-3 text-xs focus:outline-none placeholder-gray-400 font-semibold"
          />
        </div>
      </div>

      {/* 2. Brand Checkbox Selection Grid */}
      <div className="space-y-3.5">
        <label className="text-[11px] font-extrabold text-gray-400 uppercase tracking-widest block font-mono">
          Brands
        </label>
        <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto pr-1">
          {BRANDS_LIST.map((brandName) => {
            const isChecked = filterState.brands.includes(brandName);
            return (
              <button
                key={brandName}
                onClick={() => toggleBrand(brandName)}
                className={`flex items-center space-x-2 p-2 rounded-xl border text-xs font-semibold select-none transition-all cursor-pointer ${
                  isChecked
                    ? "border-emerald-600 bg-emerald-50/50 text-emerald-900"
                    : "border-gray-150 hover:bg-slate-50 text-gray-700 bg-white"
                }`}
              >
                <div
                  className={`h-4 w-4 rounded-md border flex items-center justify-center shrink-0 ${
                    isChecked
                      ? "bg-emerald-600 border-emerald-600 text-white"
                      : "bg-white border-gray-300"
                  }`}
                >
                  {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                </div>
                <span className="truncate">{brandName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Slider pricing configuration with micro-histogram */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <label className="text-[11px] font-extrabold text-gray-400 uppercase tracking-widest block font-mono">
            Price Range
          </label>
          <span className="font-mono text-[11px] font-extrabold text-emerald-850 bg-emerald-50/60 px-2 py-0.5 rounded-md">
            ${filterState.priceMin.toLocaleString()} - $
            {filterState.priceMax.toLocaleString()}
          </span>
        </div>

        {/* Dynamic Histogram graphic representation matching perfect interface display */}
        <div className="relative pt-4 px-2">
          <div className="flex items-end justify-between h-14 space-x-0.5 select-none relative z-10">
            {HISTOGRAM_BARS.map((height, idx) => {
              const fraction = idx / HISTOGRAM_BARS.length;
              const barPrice = 20000 + fraction * 40000;
              const isSelected =
                barPrice >= filterState.priceMin &&
                barPrice <= filterState.priceMax;
              return (
                <div
                  key={idx}
                  style={{ height: `${height}%` }}
                  className={`w-full rounded-xs transition-colors duration-300 ${
                    isSelected ? "bg-emerald-600" : "bg-gray-200/50"
                  }`}
                ></div>
              );
            })}
          </div>

          <div className="relative h-2 mt-2">
            {/* Range inputs overlaying */}
            <input
              type="range"
              min="20000"
              max="60000"
              step="1000"
              value={filterState.priceMin}
              onChange={(e) => handlePriceMinChange(e.target.value)}
              className="absolute pointer-events-auto h-1.5 w-full bg-transparent appearance-none cursor-pointer z-30"
              style={{
                WebkitAppearance: "none",
              }}
            />
            <input
              type="range"
              min="20000"
              max="60000"
              step="1000"
              value={filterState.priceMax}
              onChange={(e) => handlePriceMaxChange(e.target.value)}
              className="absolute pointer-events-auto h-1.5 w-full bg-transparent appearance-none cursor-pointer z-30"
              style={{
                WebkitAppearance: "none",
              }}
            />
            {/* Active connection line track */}
            <div className="inset-y-0 bg-gray-100 rounded-full left-0 right-0 z-10"></div>
            <div
              className=" inset-y-0 bg-emerald-600 rounded-full z-20"
              style={{
                left: `${((filterState.priceMin - 20000) / 40000) * 100}%`,
                right: `${100 - ((filterState.priceMax - 20000) / 40000) * 100}%`,
              }}
            ></div>
          </div>
        </div>
      </div>

      {/* 4. Multi-select fuel typings checklists */}
      <div className="space-y-3.5">
        <label className="text-[11px] font-extrabold text-gray-400 uppercase tracking-widest block font-mono">
          Fuel Type
        </label>

        <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
          {fuelTypesList.map((type) => {
            const isChecked = filterState.fuelTypes.includes(type);
            return (
              <div
                key={type}
                onClick={() => toggleFuelType(type)}
                className={`flex items-center justify-between p-2.5 rounded-xl border text-xs font-semibold cursor-pointer select-none transition-all ${
                  isChecked
                    ? "border-emerald-600 bg-emerald-50/30"
                    : "border-slate-100/70 hover:bg-slate-50 bg-white"
                }`}
              >
                <span className="text-gray-750">{type}</span>
                <div
                  className={`h-4.5 w-4.5 rounded-full border flex items-center justify-center shrink-0 ${
                    isChecked
                      ? "bg-emerald-600 border-emerald-600 text-white"
                      : "bg-white border-gray-300"
                  }`}
                >
                  {isChecked && <Check className="h-2.5 w-2.5 stroke-[3.5]" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
