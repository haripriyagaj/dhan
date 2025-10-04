
import React from 'react';

const Categories = () => {
  const categories = [
    {
      id: 1,
      title: "Medical",
      description: "Raise funds for medical treatments, surgeries, and emergencies",
      icon: "fa-heartbeat",
      color: "bg-red-100 text-red-600"
    },
    {
      id: 2,
      title: "Education",
      description: "Support education fees, school supplies, and learning resources",
      icon: "fa-graduation-cap",
      color: "bg-blue-100 text-blue-600"
    },
    {
      id: 3,
      title: "Creative",
      description: "Fund creative projects, films, music, and art initiatives",
      icon: "fa-paint-brush",
      color: "bg-purple-100 text-purple-600"
    },
    {
      id: 4,
      title: "Non-Profit",
      description: "Support NGOs and non-profit organizations making a difference",
      icon: "fa-hand-holding-heart",
      color: "bg-green-100 text-green-600"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Fundraising Categories</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Whatever cause you care about, you can find a way to raise funds for it
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map(category => (
            <div key={category.id} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className={`w-14 h-14 rounded-lg ${category.color} flex items-center justify-center mb-4`}>
                <i className={`fas ${category.icon} text-2xl`}></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{category.title}</h3>
              <p className="text-gray-600">{category.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;