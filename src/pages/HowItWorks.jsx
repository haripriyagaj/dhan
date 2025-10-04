import React, { useState, useRef, useEffect } from "react";
import { FaWhatsapp, FaArrowRight, FaHandHoldingHeart, FaShareAlt, FaRupeeSign } from "react-icons/fa";
import educationImg from "../assets/education.jpg";

const HowItWorks = () => {
  const formRef = useRef(null);
  const crowdfundRef = useRef(null);
  const stepRef = useRef(null);

  const [inViewForm, setInViewForm] = useState(false);
  const [inViewCrowdfund, setInViewCrowdfund] = useState(false);
  const [inViewSteps, setInViewSteps] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    purpose: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const scrollToForm = () => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  // Intersection Observers for animations
  useEffect(() => {
    const observerForm = new IntersectionObserver(([entry]) => setInViewForm(entry.isIntersecting), { threshold: 0.2 });
    const observerCrowd = new IntersectionObserver(([entry]) => setInViewCrowdfund(entry.isIntersecting), { threshold: 0.2 });
    const observerStep = new IntersectionObserver(([entry]) => setInViewSteps(entry.isIntersecting), { threshold: 0.2 });

    if (formRef.current) observerForm.observe(formRef.current);
    if (crowdfundRef.current) observerCrowd.observe(crowdfundRef.current);
    if (stepRef.current) observerStep.observe(stepRef.current);

    return () => {
      if (formRef.current) observerForm.unobserve(formRef.current);
      if (crowdfundRef.current) observerCrowd.unobserve(crowdfundRef.current);
      if (stepRef.current) observerStep.unobserve(stepRef.current);
    };
  }, []);

  const steps = [
    {
      icon: <FaHandHoldingHeart />,
      title: "Launch Your Fundraiser",
      desc: "Just a few simple details and you’re ready to start. Your cause goes live instantly."
    },
    {
      icon: <FaShareAlt />,
      title: "Share with Supporters",
      desc: "Share your fundraiser link with friends, family, and community to receive contributions quickly."
    },
    {
      icon: <FaRupeeSign />,
      title: "Withdraw Your Funds",
      desc: "Funds raised can be withdrawn instantly to your bank account without hassle."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white flex flex-col">

      {/* ================= Hero Section ================= */}
      <section className="py-20 px-6 bg-gradient-to-b from-purple-50 to-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          {/* Left: Tagline + Form */}
          <div className="md:w-1/2 flex flex-col justify-center items-start space-y-8">
            <h1 className="text-4xl md:text-5xl font-extrabold text-purple-800 leading-snug">
              Make a Difference Today.
              <span className="block text-purple-600 text-2xl mt-4 font-semibold">
                Start a fundraiser and impact lives instantly!
              </span>
            </h1>

            <div ref={formRef} className={`bg-white rounded-3xl shadow-xl p-8 w-full max-w-md transition-all duration-1000 ${inViewForm ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name *"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                />
                <div className="flex">
                  <select className="rounded-l-lg border border-r-0 px-3 bg-gray-100 focus:outline-none">
                    <option value="+91">+91</option>
                    <option value="+1">+1</option>
                    <option value="+44">+44</option>
                  </select>
                  <input
                    type="tel"
                    name="mobile"
                    placeholder="Mobile Number"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                  />
                </div>
                <select
                  name="purpose"
                  required
                  value={formData.purpose}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                >
                  <option value="">What will the funds be used for? *</option>
                  <option value="medical">Medical Treatment</option>
                  <option value="education">Education</option>
                  <option value="emergency">Emergency</option>
                  <option value="other">Other Cause</option>
                </select>

                <button
                  type="submit"
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg flex items-center justify-center font-semibold shadow-md transition"
                >
                  Start Fundraiser <FaArrowRight className="ml-2" />
                </button>
              </form>

              <button
                onClick={scrollToForm}
                className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg flex items-center justify-center font-semibold shadow-md transition mt-3"
              >
                <FaWhatsapp className="mr-2" /> Connect on WhatsApp
              </button>
            </div>
          </div>

          {/* Right: Image */}
          <div className="md:w-1/2 flex justify-center">
            <img
              src={educationImg}
              alt="Education Fundraiser"
              className="rounded-xl shadow-2xl object-cover w-full max-w-lg"
            />
          </div>
        </div>
      </section>

      {/* ================= Crowdfunding Section ================= */}
      <section ref={crowdfundRef} className={`py-16 px-6 bg-white transition-all duration-1000 ${inViewCrowdfund ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 text-center md:text-left">
            <h3 className="text-3xl font-bold text-purple-800 mb-4">What is Crowdfunding?</h3>
            <p className="text-gray-700">
              Crowdfunding lets you raise funds from people worldwide to support your cause or project. It's fast, transparent, and impactful.
            </p>
          </div>
          <div className="md:w-1/2 rounded-xl overflow-hidden shadow-lg">
            <div className="aspect-video">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/bERs-GlCyjo?si=4Lleuwmi8gDMVrBR"
                title="Crowdfunding Guidance"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= Three-Step Process + Mobile Mockup ================= */}
      <section ref={stepRef} className={`mt-12 py-16 px-6 bg-gradient-to-br from-purple-50 to-white transition-all duration-1000 ${inViewSteps ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">

          {/* LEFT: Steps */}
          <div className="md:w-1/2 flex flex-col space-y-8">
            {steps.map((step, idx) => (
              <div key={idx} className="flex items-start p-6 rounded-3xl shadow-lg bg-white transition transform hover:scale-105">
                <span className="bg-purple-100 rounded-full p-5 mr-5 text-3xl text-purple-600">
                  {step.icon}
                </span>
                <div>
                  <h4 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">{step.title}</h4>
                  <p className="text-gray-600">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: Mobile Mockup */}
          <div className="md:w-1/2 flex justify-center">
            <div className="w-72 h-[520px] md:h-[550px] bg-black rounded-3xl shadow-2xl border-4 border-gray-200 flex items-center justify-center relative overflow-hidden transform transition-all duration-1000 hover:scale-105">
              <div className="w-full h-full bg-white flex flex-col items-center justify-center p-8">
                <div className="rounded-full p-4 bg-teal-100 mb-6">
                  <svg width="64" height="64" fill="none">
                    <circle cx="32" cy="32" r="28" fill="#16B9AF" fillOpacity="0.25"/>
                    <circle cx="32" cy="32" r="16" fill="#16B9AF"/>
                    <path d="M25 33l7 7 11-13" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="text-center text-lg md:text-xl font-semibold text-teal-600 mt-2">
                  And just like that, in a moment, your fundraiser is live!
                </div>
              </div>
              {/* Phone notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-b-2xl"></div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default HowItWorks;
