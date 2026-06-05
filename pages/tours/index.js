import Head from "next/head";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TourCard from "@/components/TourCard";
import { tours } from "@/data/tours";
import { HiSearch, HiFilter } from "react-icons/hi";

const locations = [...new Set(tours.map((t) => t.location.split(",")[0].trim()))];
const priceRanges = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under $1,500", min: 0, max: 1500 },
  { label: "$1,500 - $2,500", min: 1500, max: 2500 },
  { label: "Above $2,500", min: 2500, max: Infinity },
];

export default function Tours() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [priceRange, setPriceRange] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = tours.filter((tour) => {
    const matchSearch =
      tour.title.toLowerCase().includes(search.toLowerCase()) ||
      tour.location.toLowerCase().includes(search.toLowerCase());
    const matchLocation = !location || tour.location.includes(location);
    const range = priceRanges[priceRange];
    const matchPrice = tour.price >= range.min && tour.price <= range.max;
    return matchSearch && matchLocation && matchPrice;
  });

  return (
    <>
      <Head>
        <title>Tours | Avva Travel Agency</title>
        <meta
          name="description"
          content="Browse our curated selection of travel packages and tours."
        />
      </Head>

      <div className="pt-24 pb-12 bg-gradient-to-br from-primary/5 to-accent/5 dark:from-primary/10 dark:to-accent/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              Our Tours
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-3 max-w-2xl mx-auto">
              Discover hand-picked destinations and unforgettable experiences
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto"
          >
            <div className="relative">
              <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search tours or destinations..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>

            <div className="flex items-center justify-between mt-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-primary transition-colors cursor-pointer"
              >
                <HiFilter className="w-4 h-4" />
                Filters
              </button>
              <span className="text-sm text-gray-500">
                {filtered.length} tour{filtered.length !== 1 ? "s" : ""} found
              </span>
            </div>

            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="flex flex-wrap gap-4 mt-4 p-4 bg-white dark:bg-dark-card rounded-xl border border-gray-200 dark:border-dark-border">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1.5">
                        Location
                      </label>
                      <select
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-dark-border rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                      >
                        <option value="">All Locations</option>
                        {locations.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1.5">
                        Price Range
                      </label>
                      <select
                        value={priceRange}
                        onChange={(e) => setPriceRange(Number(e.target.value))}
                        className="px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-dark-border rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                      >
                        {priceRanges.map((range, i) => (
                          <option key={i} value={i}>
                            {range.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      <section className="py-12 bg-white dark:bg-dark-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((tour, i) => (
                <TourCard key={tour.id} tour={tour} index={i} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                No tours found matching your criteria.
              </p>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
