import Link from "next/link";
import { motion } from "framer-motion";
import { HiStar, HiClock, HiLocationMarker } from "react-icons/hi";

export default function TourCard({ tour, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group bg-white dark:bg-dark-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      <Link href={`/tours/${tour.id}`} className="block">
        <div className="relative h-56 overflow-hidden">
          <motion.img
            src={tour.image}
            alt={tour.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute top-4 right-4 bg-white/90 dark:bg-dark-card/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-primary">
            ${tour.price}
          </div>
          <div className="absolute bottom-4 left-4 flex items-center gap-1 text-white text-sm">
            <HiStar className="w-4 h-4 text-yellow-400" />
            <span>{tour.rating}</span>
            <span className="text-white/70">({tour.reviews})</span>
          </div>
        </div>
        <div className="p-5">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors duration-200">
            {tour.title}
          </h3>
          <div className="flex items-center gap-2 mt-2 text-sm text-gray-500 dark:text-gray-400">
            <HiLocationMarker className="w-4 h-4" />
            <span>{tour.location}</span>
          </div>
          <div className="flex items-center gap-2 mt-1 text-sm text-gray-500 dark:text-gray-400">
            <HiClock className="w-4 h-4" />
            <span>{tour.duration}</span>
          </div>
          <p className="mt-3 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
            {tour.description}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
