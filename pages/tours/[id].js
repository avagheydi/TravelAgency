import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { motion } from "framer-motion";
import { tours } from "@/data/tours";
import {
  HiStar,
  HiClock,
  HiLocationMarker,
  HiArrowLeft,
  HiCheck,
  HiCurrencyDollar,
  HiPhone,
  HiMail,
} from "react-icons/hi";

export default function TourDetail() {
  const router = useRouter();
  const { id } = router.query;
  const tour = tours.find((t) => t.id === Number(id));

  if (!tour) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Tour Not Found
          </h2>
          <Link
            href="/tours"
            className="text-primary hover:text-primary-dark transition-colors"
          >
            Back to Tours
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{tour.title} | Avva Travel Agency</title>
        <meta name="description" content={tour.description} />
      </Head>

      <div className="pt-20">
        <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
          <motion.img
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            src={tour.image}
            alt={tour.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Link
                  href="/tours"
                  className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-4"
                >
                  <HiArrowLeft className="w-4 h-4" />
                  Back to Tours
                </Link>
                <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">
                  {tour.title}
                </h1>
                <div className="flex flex-wrap items-center gap-4 text-white/80">
                  <span className="flex items-center gap-1">
                    <HiLocationMarker className="w-4 h-4" />
                    {tour.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <HiClock className="w-4 h-4" />
                    {tour.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <HiStar className="w-4 h-4 text-yellow-400" />
                    {tour.rating} ({tour.reviews} reviews)
                  </span>
                  <span className="flex items-center gap-1 text-2xl font-bold text-white">
                    <HiCurrencyDollar className="w-5 h-5" />
                    {tour.price}
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-10">
              <motion.section
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  About This Tour
                </h2>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                  {tour.description}
                </p>
              </motion.section>

              <motion.section
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Tour Highlights
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {tour.highlights.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3 bg-gray-50 dark:bg-dark-card rounded-xl px-4 py-3"
                    >
                      <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                        <HiCheck className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-gray-700 dark:text-gray-300">
                        {item}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.section>

              <motion.section
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  What&apos;s Included
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {tour.includes.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3 bg-green-50 dark:bg-green-900/20 rounded-xl px-4 py-3"
                    >
                      <div className="w-8 h-8 bg-green-100 dark:bg-green-900/40 rounded-lg flex items-center justify-center shrink-0">
                        <HiCheck className="w-4 h-4 text-green-600 dark:text-green-400" />
                      </div>
                      <span className="text-gray-700 dark:text-gray-300">
                        {item}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            </div>

            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="sticky top-24 bg-white dark:bg-dark-card rounded-2xl shadow-xl p-6 border border-gray-200 dark:border-dark-border"
              >
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-primary">
                    ${tour.price}
                  </div>
                  <div className="text-sm text-gray-500">per person</div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Duration</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {tour.duration}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Rating</span>
                    <span className="flex items-center gap-1 font-medium">
                      <HiStar className="w-4 h-4 text-yellow-400" />
                      {tour.rating}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Location</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {tour.location}
                    </span>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="block w-full bg-primary hover:bg-primary-dark text-white text-center py-3 rounded-xl font-semibold transition-all duration-300 mb-3"
                >
                  Book Now
                </Link>

                <div className="text-center text-xs text-gray-500">
                  <p className="flex items-center justify-center gap-1 mb-2">
                    <HiPhone className="w-3 h-3" />
                    Call us: +1 (555) 123-4567
                  </p>
                  <p className="flex items-center justify-center gap-1">
                    <HiMail className="w-3 h-3" />
                    info@avvatravel.com
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
