import React from "react";

const fundraisers = [
  {
    title: "Support My Dad’s Brain Injury Recovery – Urgent Help Needed",
    by: "Alok Ramayan Chaurasia",
    raised: "₹35,38,319",
    goal: "₹40,00,000",
    percent: 88,
    daysLeft: 7,
    supporters: 4151,
  },
  {
    title: "Help Us Bring Home Our Premature Newborn Twins!",
    by: "Anurag Srivastava",
    raised: "₹31,96,674",
    goal: "₹35,00,000",
    percent: 91,
    daysLeft: 31,
    supporters: 1584,
  },
];

const DonationPage = () => (
  <div className="bg-gray-50 min-h-screen py-8 px-4">
    <div className="max-w-6xl mx-auto flex gap-10">
      {/* Left Side: No Past Donations */}
      <div className="w-96 bg-white rounded-xl shadow-md p-8 flex flex-col items-center">
        {/* Illustration (replace as needed) */}
        <div className="mb-4 flex gap-2">
          <div className="bg-gray-100 w-16 h-20 rounded-lg flex items-center justify-center">
            <span role="img" aria-label="clipboard" className="text-3xl">📋</span>
          </div>
          <div className="bg-gray-100 w-16 h-20 rounded-lg flex items-center justify-center">
            <span role="img" aria-label="sad-face" className="text-3xl">😔</span>
          </div>
        </div>
        <h2 className="text-2xl font-bold mb-2">No Past Donations</h2>
        <p className="text-gray-600 text-center mb-4">
          Your upcoming contributions will be listed here. Join us in helping people raise funds and building a brighter future!
        </p>
        <div className="flex gap-2 mt-2">
          <img src="https://i.pravatar.cc/30?img=1" className="w-5 h-5 rounded-full" alt="" />
          <img src="https://i.pravatar.cc/30?img=2" className="w-5 h-5 rounded-full" alt="" />
          <img src="https://i.pravatar.cc/30?img=3" className="w-5 h-5 rounded-full" alt="" />
        </div>
        <span className="text-xs text-gray-400 font-semibold mt-2">
          Trusted by 50 Lakh+ Donors
        </span>
      </div>

      {/* Right Side: Donation Cards and Carousel */}
      <div className="flex-1">
        <div className="bg-white rounded-xl shadow-md flex items-center justify-between px-6 py-3 mb-4">
          <h2 className="font-semibold text-xl mb-0">Start Donating Now!</h2>
          <a href="#" className="text-violet-600 font-medium hover:underline text-sm">View More</a>
        </div>
        <div className="flex gap-6 pb-2 overflow-x-auto">
          {fundraisers.map((item, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow border min-w-[320px] w-80">
              <div className="w-full h-48 bg-gray-200 rounded-t-lg" />
              <div className="p-4">
                <h3 className="font-semibold mb-1 text-md">{item.title}</h3>
                <div className="text-sm text-gray-500 mb-2">by {item.by}</div>
                <div className="font-bold text-gray-700 text-base mb-2">
                  {item.raised} <span className="font-normal text-gray-400">raised out of {item.goal}</span>
                </div>
                {/* Progress bar */}
                <div className="flex items-center gap-2 mb-2">
                  <div className="relative w-2/3 h-2 bg-gray-200 rounded-md">
                    <div
                      className="absolute left-0 top-0 h-2 rounded bg-violet-600"
                      style={{ width: `${item.percent}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-violet-700 font-semibold">{item.percent}%</span>
                </div>
                <div className="flex items-center justify-between mb-2 text-xs text-gray-600">
                  <span>{item.daysLeft} Days Left</span>
                  <span>❤️ {item.supporters} supporters</span>
                </div>
                <div className="flex gap-2 pt-2">
                  <button className="w-1/2 bg-gray-100 text-violet-600 rounded px-2 py-1 font-medium">Share</button>
                  <button className="w-1/2 bg-violet-600 text-white rounded px-2 py-1 font-medium">Donate →</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Carousel Dots */}
        <div className="flex gap-2 mt-3 justify-center">
          <button className="w-2 h-2 bg-gray-300 rounded-full"></button>
          <button className="w-2 h-2 bg-violet-600 rounded-full"></button>
          <button className="w-2 h-2 bg-gray-300 rounded-full"></button>
        </div>
      </div>
    </div>
  </div>
);

export default DonationPage;
