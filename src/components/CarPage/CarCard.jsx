import { Heart, ArrowUpRight } from "lucide-react";

export default function CarCard({
  cars,
  layoutMode = "grid",
  isFav = () => false,
  toggleFavorite = () => {},
  onSelectCar = () => {},
}) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cars.map((car) => (
        <div
          key={car.id}
          onClick={() => onSelectCar(car.id)}
          className="group bg-white rounded-[2rem] border border-gray-150 p-6 flex flex-col justify-between cursor-pointer hover:shadow-lg transition-all duration-300 min-h-[390px] font-sans select-none"
        >
          {/* Header */}
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-bold text-[19px] text-gray-900 group-hover:text-emerald-950 transition-colors">
                {car.name}
              </h3>

              <div className="text-gray-400 text-xs font-medium mt-0.5">
                {car.brand} • {car.fuelType?.join(" • ")}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <span className="font-mono text-base font-bold text-gray-900">
                ${car.price.toLocaleString()}
              </span>

              <div className="p-2 bg-slate-50 border border-gray-150 rounded-full">
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative py-6 flex justify-center my-auto">
            <img
              src={car.image}
              alt={car.name}
              className="max-h-36 object-contain transition-transform duration-500 group-hover:scale-105 drop-shadow-[2px_14px_18px_rgba(0,0,0,0.06)]"
            />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-2 text-center pt-4 border-t border-gray-100">
            <div>
              <div className="text-gray-900 text-sm font-bold">
                {car.stats.maxTorque}
              </div>
              <div className="text-gray-400 text-[10px]">Torque</div>
            </div>

            <div>
              <div className="text-gray-900 text-sm font-bold">
                {car.stats.acceleration}
              </div>
              <div className="text-gray-400 text-[10px]">0–100</div>
            </div>

            <div>
              <div className="text-gray-900 text-sm font-bold">
                {car.stats.topSpeed}
              </div>
              <div className="text-gray-400 text-[10px]">Speed</div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-150">
            <span className="text-gray-400 text-[11px] uppercase font-mono">
              Model {car.year}
            </span>

            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(car.id);
              }}
              className="p-2 rounded-full hover:bg-rose-50 text-gray-400 hover:text-rose-500"
            >
              <Heart
                className={`h-4 w-4 ${
                  isFav(car.id) ? "fill-rose-500 text-rose-500" : ""
                }`}
              />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
