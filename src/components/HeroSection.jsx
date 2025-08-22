import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import bullet from "../assets/bullet.jpg"; // Ensure this path is correct

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative bg-gradient-to-br from-white via-blue-50 to-blue-100 pt-20 pb-20 md:pt-32 md:pb-28">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 items-center gap-12">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center md:text-left"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800 leading-tight">
            Safe Driving <span className="text-blue-600">Starts Here</span> 🚗
          </h1>
          <p className="mt-6 text-xl md:text-2xl text-gray-600">
            Professional ICBC-Approved Driving Lessons to Build Confidence and Safety on the Road.
          </p>

          <div className="mt-8 flex justify-center md:justify-start gap-6">
            <button
              onClick={() => navigate("/lessons")}
              className="px-8 py-3 bg-blue-600 text-white rounded-full font-semibold shadow-lg hover:bg-blue-700 transition duration-300"
            >
              Book Now
            </button>
            <button className="px-8 py-3 bg-white text-blue-600 border border-blue-600 rounded-full font-semibold shadow-lg hover:bg-gray-100 transition duration-300">
              Learn More
            </button>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <img
            src={bullet}
            alt="Driving School"
            className="rounded-2xl shadow-xl"
          />
          {/* Decorative glow effect */}
          <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-blue-300 rounded-full opacity-30 blur-3xl"></div>
        </motion.div>
      </div>
    </section>
  );
}
