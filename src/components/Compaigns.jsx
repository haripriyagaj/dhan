import React from "react";
import { Heart } from "lucide-react";

const compaigns = [
  {
    id: 1,
    title: "Help Ankit Fight Cancer",
    description: "Ankit needs urgent treatment for leukemia.",
    category: "Healthcare",
    image: "https://source.unsplash.com/600x400/?hospital,patient",
    raised: 120000,
    goal: 500000,
    progress: (120000 / 500000) * 100,
  },
  {
    id: 2,
    title: "Support Rural Education",
    description: "Help provide education for underprivileged children.",
    category: "Education",
    image: "https://source.unsplash.com/600x400/?school,children",
    raised: 80000,
    goal: 200000,
    progress: (80000 / 200000) * 100,
  },
  {
    id: 3,
    title: "Animal Shelter Needs Help",
    description: "Provide food and shelter for rescued animals.",
    category: "Animals",
    image: "https://source.unsplash.com/600x400/?dogs,animals",
    raised: 50000,
    goal: 150000,
    progress: (50000 / 150000) * 100,
  },
];

const CompaignCard = ({ compaign }) => (
  <div className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden">
    <div className="relative">
      <img
        src={compaign.image}
        alt={compaign.title}
        className="w-full h-48 object-cover"
      />
      <span className="absolute top-3 left-3 bg-green-600 text-white text-xs px-3 py-1 rounded-full">
        {compaign.category}
      </span>
    </div>
    <div className="p-5 space-y-3">
      <h3 className="text-lg font-semibold text-gray-900">
        {compaign.title}
      </h3>
      <p className="text-sm text-gray-600 line-clamp-2">
        {compaign.description}
      </p>

      {/* Progress */}
      <div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div
            className="bg-green-600 h-2.5 rounded-full"
            style={{ width: `${compaign.progress}%` }}
          />
        </div>
        <p className="text-sm text-gray-500 mt-1">
          ₹{compaign.raised.toLocaleString()} raised of ₹
          {compaign.goal.toLocaleString()}
        </p>
      </div>

      {/* Actions */}
      <div className="flex justify-between items-center">
        <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700">
          Donate
        </button>
        <Heart className="text-gray-400 hover:text-red-500 cursor-pointer" />
      </div>
    </div>
  </div>
);

const Compaigns = () => {
  return (
    <section id="compaigns" className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
          Featured Compaigns
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {compaigns.map((c) => (
            <CompaignCard key={c.id} compaign={c} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Compaigns;
