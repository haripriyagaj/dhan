// src/pages/OurStory.jsx
import React, { useEffect } from "react";
import { FaChild, FaFemale, FaStethoscope, FaSmile } from "react-icons/fa";
import { GiOpenBook } from "react-icons/gi";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";

// Animation variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const staggerChildren = {
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

// Animated component
const AnimatedSection = ({ children, className, id }) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  return (
    <motion.div
      id={id} // <-- ID for scrolling
      ref={ref}
      animate={controls}
      initial="hidden"
      variants={staggerChildren}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const AnimatedItem = ({ children }) => {
  return <motion.div variants={fadeIn}>{children}</motion.div>;
};

const OurStory = () => {
  return (
    <div className="bg-gray-50 text-gray-800 overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-violet-600 to-purple-800 py-20 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-30"></div>
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Our <span className="text-yellow-400">Story</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl leading-relaxed"
            >
              At Dhanalakshmi Foundation, we are committed to bringing
              sustainable change through education, healthcare, and community
              empowerment. Together, we are building a brighter future for
              children and women in need.
            </motion.p>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-8 bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Join Our Mission
            </motion.button>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex-1"
          >
            <img
              src="https://images.unsplash.com/photo-1600880292105-69d83c9b0d1d"
              alt="Our Work"
              className="rounded-2xl shadow-2xl"
            />
          </motion.div>
        </div>
      </section>

      {/* What We Do Section */}
      <section id="what-we-do" className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-violet-700 mb-6"
          >
            Our Mission & Vision
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed"
          >
            We envision a society where every individual has access to education,
            healthcare, and opportunities to thrive. Our mission is to empower
            communities through sustainable initiatives that create lasting
            change.
          </motion.p>
        </div>
      </section>

      {/* 3 Feature Boxes (part of What We Do) */}
      <AnimatedSection id="what-we-do" className="py-20 bg-gray-100">
        <div className="container mx-auto px-6 grid md:grid-cols-3 gap-10">
          {[
            {
              title: "Education",
              desc: "Quality education in remote villages, supported with faculty, infrastructure and technology.",
              icon: <GiOpenBook className="w-12 h-12 text-violet-600" />,
              color: "bg-violet-100",
            },
            {
              title: "Healthcare",
              desc: "Affordable healthcare, preventive programs, and awareness campaigns for healthier communities.",
              icon: <FaStethoscope className="w-12 h-12 text-violet-600" />,
              color: "bg-blue-100",
            },
            {
              title: "Children",
              desc: "Creating awareness, fun-based learning, and continuous mentorship to empower children.",
              icon: <FaChild className="w-12 h-12 text-violet-600" />,
              color: "bg-pink-100",
            },
          ].map((box, i) => (
            <AnimatedItem key={i}>
              <div
                className={`${box.color} p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 h-full flex flex-col items-center text-center`}
              >
                <div className="mb-6 p-4 bg-white rounded-full shadow-md">
                  {box.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-violet-700">
                  {box.title}
                </h3>
                <p className="text-gray-600 flex-grow">{box.desc}</p>
                <button className="mt-6 text-violet-600 font-semibold hover:text-violet-800 transition-colors">
                  Learn more →
                </button>
              </div>
            </AnimatedItem>
          ))}
        </div>
      </AnimatedSection>

      {/* Our Impact Section */}
      <section
        id="our-impact"
        className="py-20 bg-gradient-to-r from-violet-700 to-purple-900 text-white"
      >
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold text-center mb-16"
          >
            Our Impact in Numbers
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: 400000, label: "Total Donations & Amount Spent" },
              { number: 185000, label: "Total Persons Benefited / Reached" },
              { number: 100, label: "Total Districts Covered" },
              { number: 5000, label: "Children Educated" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center p-6 bg-white bg-opacity-10 rounded-xl backdrop-blur-sm"
              >
                <div className="text-4xl md:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-500 mb-2">
                  <CountUp end={stat.number} duration={3} separator="," />+
                </div>
                <div className="text-lg text-black">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Roadmap Section */}
      <AnimatedSection id="our-roadmap" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <motion.h2
            variants={fadeIn}
            className="text-3xl md:text-4xl font-bold text-center text-violet-700 mb-16"
          >
            Our Focus Areas (Roadmap)
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Child Focused */}
            <AnimatedItem>
              <div className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-violet-600 hover:shadow-xl transition-all duration-300 h-full">
                <div className="flex items-center mb-6">
                  <div className="bg-violet-100 p-3 rounded-full mr-4">
                    <FaChild className="w-8 h-8 text-violet-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-violet-700">
                    Child Focused
                  </h3>
                </div>
                <ul className="text-gray-700 space-y-3">
                  <li>Education in Remote Villages</li>
                  <li>Fun based Learning</li>
                  <li>Faculty, Infrastructure, Facilities</li>
                  <li>Technology resources</li>
                  <li>Continuous Support & Mentorship</li>
                </ul>
              </div>
            </AnimatedItem>

            {/* Women Focused */}
            <AnimatedItem>
              <div className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-pink-500 hover:shadow-xl transition-all duration-300 h-full">
                <div className="flex items-center mb-6">
                  <div className="bg-pink-100 p-3 rounded-full mr-4">
                    <FaFemale className="w-8 h-8 text-pink-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-violet-700">
                    Women Focused
                  </h3>
                </div>
                <ul className="text-gray-700 space-y-3">
                  <li>Opportunity to acquire skills</li>
                  <li>Rise above violence</li>
                  <li>Financial freedom</li>
                  <li>Awareness of rights</li>
                  <li>Tech for empowerment</li>
                </ul>
              </div>
            </AnimatedItem>

            {/* Healthcare */}
            <AnimatedItem>
              <div className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-green-500 hover:shadow-xl transition-all duration-300 h-full">
                <div className="flex items-center mb-6">
                  <div className="bg-green-100 p-3 rounded-full mr-4">
                    <FaStethoscope className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-violet-700">
                    Preventive Healthcare
                  </h3>
                </div>
                <ul className="text-gray-700 space-y-3">
                  <li>Affordable Hospitals</li>
                  <li>Awareness Campaigns</li>
                  <li>Health Checkups</li>
                  <li>Regular Consulting</li>
                  <li>Physician Support</li>
                </ul>
              </div>
            </AnimatedItem>

            {/* Happiness */}
            <AnimatedItem>
              <div className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-yellow-400 hover:shadow-xl transition-all duration-300 h-full">
                <div className="flex items-center mb-6">
                  <div className="bg-yellow-100 p-3 rounded-full mr-4">
                    <FaSmile className="w-8 h-8 text-yellow-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-violet-700">
                    Happiness
                  </h3>
                </div>
                <ul className="text-gray-700 space-y-3">
                  <li>Ananda Deepavali & Festivals</li>
                  <li>Freedom of Expression</li>
                  <li>Sharing Resources</li>
                  <li>True Index of Life</li>
                </ul>
              </div>
            </AnimatedItem>
          </div>
        </div>
      </AnimatedSection>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-violet-600 to-purple-800 text-white">
        <div className="container mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-6"
          >
            Join Us in Making a Difference
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl max-w-3xl mx-auto mb-10"
          >
            Your support can transform lives and create lasting change in
            communities. Together, we can build a brighter future.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <button className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold py-3 px-8 rounded-lg transition-all duration-300">
              Donate Now
            </button>
            <button className="bg-transparent hover:bg-white hover:text-violet-700 border-2 border-white text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300">
              Volunteer
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default OurStory;
