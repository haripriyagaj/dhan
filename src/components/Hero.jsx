import React, { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useNavigate } from "react-router-dom";
const trendingFundraisers = [
  {
    title: "Support My Dad's Brain Injury Recovery – Urgent Help Needed",
    organizer: "Alok Ramayan Chaurasia",
    raised: "₹34,80,834",
    goal: "₹40,00,000",
    daysLeft: 14,
    supporters: 4104,
    img: "https://images.unsplash.com/photo-1588776814546-0e8c03787c6d?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Help Us Bring Home Our Premature Newborn Twins!",
    organizer: "Anurag Srivastava",
    raised: "₹31,04,401",
    goal: "₹35,00,000",
    daysLeft: 8,
    supporters: 1524,
    img: "https://images.unsplash.com/photo-1588776814557-4a7e7f70fc2c?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "My 4-year old is battling with a second relapse of cancer",
    organizer: "Vishwajeet Singh",
    raised: "₹28,75,704",
    goal: "₹52,00,000",
    daysLeft: 18,
    supporters: 867,
    img: "https://images.unsplash.com/photo-1601597111428-85a091dd4c8f?auto=format&fit=crop&w=800&q=80"
  }
];

const steps = [
  {
    title: "Start your fundraiser",
    description: "It'll take only 2 minutes. Just tell us a few details about you and the ones you are raising funds for.",
    icon: "📝"
  },
  {
    title: "Share your fundraiser",
    description: "Share the fundraiser with your friends and family. Support will start pouring in.",
    icon: "📤"
  },
  {
    title: "Withdraw Funds",
    description: "The funds raised can be withdrawn without any hassle directly to your bank account.",
    icon: "💳"
  }
];

const categories = [
  {
    title: "Medical",
    description: "Raise funds for medical treatments, surgeries, and emergencies",
    icon: "🏥",
    color: "bg-gradient-to-r from-purple-200 to-purple-400 text-purple-800"
  },
  {
    title: "Children",
    description: "Support children's education, healthcare, and welfare",
    icon: "🧒",
    color: "bg-gradient-to-r from-pink-200 to-pink-400 text-pink-800"
  },
  {
    title: "Education",
    description: "Fund education fees, school supplies, and learning resources",
    icon: "🎓",
    color: "bg-gradient-to-r from-indigo-200 to-indigo-400 text-indigo-800"
  }
];

const successStories = [
  {
    title: "Rohan's Heart Surgery",
    amount: "₹12,50,000 raised",
    description: "Little Rohan successfully underwent heart surgery with the support of 2,500 donors",
    img: "https://images.unsplash.com/photo-1606813904961-0a3a2e4a2e4c?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Community School Project",
    amount: "₹8,70,000 raised",
    description: "Built a new classroom for underprivileged children in rural Maharashtra",
    img: "https://images.unsplash.com/photo-1596496059220-cb46ecb2c4ef?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Flood Relief in Kerala",
    amount: "₹25,00,000 raised",
    description: "Provided essential supplies to 500+ families affected by floods",
    img: "https://images.unsplash.com/photo-1596228880025-0db8b1b3d3fa?auto=format&fit=crop&w=800&q=80"
  }
];

export default function FundraisingPlatform() {
  const navigate = useNavigate();
  const [visibleFundraisers, setVisibleFundraisers] = useState(3);
  const contributorsControls = useAnimation();
  const fundraisersControls = useAnimation();
  const feeControls = useAnimation();

  // Hero stats animation
  useEffect(() => {
    const duration = 2;
    const contributorsTarget = 7200000;
    const fundraisersTarget = 320000;
    const feeTarget = 0;

    const interval = 50;
    let currentContributors = 0;
    let currentFundraisers = 0;
    let currentFee = 0;
    const stepsCount = duration * 1000 / interval;

    const contributorsStep = contributorsTarget / stepsCount;
    const fundraisersStep = fundraisersTarget / stepsCount;
    const feeStep = feeTarget / stepsCount;

    const counter = setInterval(() => {
      currentContributors += contributorsStep;
      currentFundraisers += fundraisersStep;
      currentFee += feeStep;

      contributorsControls.set(Math.floor(currentContributors));
      fundraisersControls.set(Math.floor(currentFundraisers));
      feeControls.set(Math.floor(currentFee));

      if (currentContributors >= contributorsTarget) {
        clearInterval(counter);
        contributorsControls.set(contributorsTarget);
        fundraisersControls.set(fundraisersTarget);
        feeControls.set(feeTarget);
      }
    }, interval);

    return () => clearInterval(counter);
  }, []);

  // Hero floating animation
  const floatVariant = {
    float: { y: [0, -10, 0], transition: { duration: 4, repeat: Infinity, ease: "easeInOut" } }
  };

  const heroHeading = "Every Life Deserves a Chance – Help Make It Happen";

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-purple-100 to-purple-200 font-sans">
      
      {/* Hero Section */}
      <section className="relative bg-purple-100 py-12 px-4 rounded-b-3xl overflow-hidden">
        {/* Decorative Purple Bubbles */}
        <div className="absolute top-0 left-0 w-40 h-40 bg-purple-300 rounded-full opacity-30 blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute top-1/3 right-0 w-56 h-56 bg-purple-400 rounded-full opacity-20 blur-3xl translate-x-1/4 -translate-y-1/4"></div>
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-purple-200 rounded-full opacity-25 blur-2xl -translate-x-1/3 translate-y-1/4"></div>

        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="bg-purple-500 w-full flex items-center justify-center py-2 rounded-t-lg mb-6 relative z-10">
          <span className="text-xs md:text-base font-semibold text-white">
            <span className="bg-purple-200 text-xs px-2 py-1 rounded-full mr-2 text-purple-800">social impact plan</span>
            Save A Life Every Month With Our SIP! &nbsp;
            <a href="#" className="underline font-bold">Start Monthly Giving &nbsp;→</a>
          </span>
        </motion.div>

        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between relative z-10">
          <div className="flex space-x-4 w-full md:w-2/5 justify-center mb-8 md:mb-0">
            {[ "https://images.unsplash.com/photo-1616627980554-3670d70e416c?auto=format&fit=crop&w=400&q=80",
               "https://images.unsplash.com/photo-1588776814546-0e8c03787c6d?auto=format&fit=crop&w=400&q=80",
               "https://images.unsplash.com/photo-1601597111428-85a091dd4c8f?auto=format&fit=crop&w=400&q=80"
            ].map((src, i) => (
              <motion.img
                key={i}
                src={src}
                alt="Hero"
                variants={floatVariant}
                animate="float"
                initial={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.3, duration: 1 }}
                className={`rounded-lg shadow-2xl object-cover border-4 border-white ${i === 0 ? "w-32 h-52" : i === 1 ? "w-40 h-60" : "w-32 h-52"}`}
              />
            ))}
          </div>

          <div className="max-w-lg w-full md:w-1/2 text-center md:text-left">
            {/* Word-by-word animated heading */}
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 leading-tight mb-2 flex flex-wrap justify-center md:justify-start">
              {heroHeading.split(" ").map((word, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                  className="mr-2"
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <div className="flex flex-wrap justify-center md:justify-start space-x-4 my-4 font-bold text-lg">
              <div>
                <span className="text-purple-600 text-2xl">0%</span>
                <div className="font-normal text-sm text-gray-400">PLATFORM FEE*</div>
              </div>
              <div>
                <span className="text-purple-600 text-2xl">72 Lakh+</span>
                <div className="font-normal text-sm text-gray-400">CONTRIBUTORS</div>
              </div>
              <div>
                <span className="text-purple-600 text-2xl">3.2 Lakh+</span>
                <div className="font-normal text-sm text-gray-400">FUNDRAISERS</div>
              </div>
            </div>

            <p className="text-md text-gray-600 mb-5">
              Our <span className="text-purple-700 font-bold">0% Platform fees*</span> ensures maximum funds for you
            </p>
            <button className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-8 py-3 rounded-lg text-lg mb-2 transition-all shadow-lg">
              Start a Fundraiser for FREE
            </button>
          </div>
        </div>
      </section>


      {/* Trending Fundraisers */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-gray-900 font-serif">Trending Fundraisers</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Explore the most active fundraisers right now</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trendingFundraisers.map((fundraiser, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-shadow duration-300"
              onClick={() => navigate(`/fundraiserdetails/`)}>
                <img src={fundraiser.img} alt={fundraiser.title} className="w-full h-56 object-cover" />
                <div className="p-6">
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">{fundraiser.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">by {fundraiser.organizer}</p>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-700 mb-1">
                      <span className="font-medium">{fundraiser.raised} raised</span>
                      <span>of {fundraiser.goal}</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-2 bg-purple-600 rounded-full transition-all duration-500"
                        style={{
                          width: `${(parseInt(fundraiser.raised.replace(/[₹,]/g, '')) / parseInt(fundraiser.goal.replace(/[₹,]/g, ''))) * 100}%`
                        }}
                      />
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-sm text-gray-600 mb-4">
                    <span>{fundraiser.daysLeft} days left</span>
                    <span>{fundraiser.supporters.toLocaleString()} supporters</span>
                  </div>
                  <div className="flex justify-between">
                    <button className="text-purple-600 hover:text-purple-800 font-medium text-sm flex items-center">Share</button>
                    <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">Contribute</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16 bg-purple-50">
        <div className="max-w-6xl mx-auto px-4 text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-gray-900 font-serif">Start a Fundraiser in 3 Steps</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Quick, easy, and completely free</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
          {steps.map((step, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 text-center">
              <div className="w-20 h-20 mx-auto rounded-full flex items-center justify-center bg-gradient-to-tr from-purple-200 to-purple-400 text-purple-900 text-3xl mb-4">{step.icon}</div>
              <h3 className="font-semibold text-lg mb-3 text-gray-900">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <button className="bg-purple-600 hover:bg-purple-700 text-white px-10 py-4 rounded-full font-semibold shadow-lg transition-all">Start a Fundraiser for Free</button>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-gray-900 font-serif">Causes you can raise funds for</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Personal needs, social causes, or creative ideas – we’ve got you covered.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
          {categories.map((category, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl p-8 transition-shadow duration-300 text-center">
              <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center text-3xl mb-4 ${category.color}`}>{category.icon}</div>
              <h3 className="font-semibold text-lg mb-3 text-gray-900">{category.title}</h3>
              <p className="text-gray-600">{category.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 bg-purple-50">
        <div className="max-w-6xl mx-auto px-4 text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-gray-900 font-serif">Success Stories</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">See the impact our community has created</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
          {successStories.map((story, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <img src={story.img} alt={story.title} className="w-full h-56 object-cover" />
              <div className="p-6">
                <h3 className="font-semibold text-lg text-gray-900 mb-2">{story.title}</h3>
                <p className="text-purple-600 font-medium mb-3">{story.amount}</p>
                <p className="text-gray-600">{story.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
