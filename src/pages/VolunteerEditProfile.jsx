import React, { useState } from "react";
import { FaPlus, FaTrash } from "react-icons/fa";

const VolunteerEditProfile = () => {
  const [photo, setPhoto] = useState(null);
  const [interests, setInterests] = useState([]);
  const [education, setEducation] = useState([]);
  const [employment, setEmployment] = useState([]);

  // Handle file upload
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) setPhoto(URL.createObjectURL(file));
  };

  // Profile completion logic
  const completion =
    (photo ? 20 : 0) +
    (interests.length > 0 ? 20 : 0) +
    (education.length > 0 ? 20 : 0) +
    (employment.length > 0 ? 20 : 0);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-semibold mb-6">Edit Volunteer Profile</h2>

        {/* Profile Completion */}
        <div className="mb-6">
          <div className="flex justify-between mb-1">
            <span className="text-sm font-medium text-gray-700">Profile Completion</span>
            <span className="text-sm text-gray-600">{completion}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-green-600 h-3 rounded-full"
              style={{ width: `${completion}%` }}
            ></div>
          </div>
        </div>

        {/* Photo Upload */}
        <div className="mb-6">
          <label className="block text-gray-700 mb-2">Profile Photo</label>
          {photo ? (
            <div className="flex items-center space-x-4">
              <img src={photo} alt="Profile" className="w-20 h-20 rounded-full" />
              <button
                onClick={() => setPhoto(null)}
                className="text-red-600 hover:underline"
              >
                Remove Photo
              </button>
            </div>
          ) : (
            <input type="file" accept="image/*" onChange={handlePhotoUpload} />
          )}
        </div>

        {/* Volunteer Interests */}
        <ExpandableSection
          title="Volunteer Interests"
          items={interests}
          setItems={setInterests}
        />

        {/* Education */}
        <ExpandableSection
          title="Education"
          items={education}
          setItems={setEducation}
        />

        {/* Employment */}
        <ExpandableSection
          title="Employment"
          items={employment}
          setItems={setEmployment}
        />

        {/* Save Button */}
        <div className="mt-6">
          <button className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

// Expandable section component
const ExpandableSection = ({ title, items, setItems }) => {
  const [input, setInput] = useState("");

  const addItem = () => {
    if (input.trim()) {
      setItems([...items, input]);
      setInput("");
    }
  };

  const removeItem = (i) => {
    setItems(items.filter((_, index) => index !== i));
  };

  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-semibold">{title}</h3>
        <button
          onClick={addItem}
          className="flex items-center bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
        >
          <FaPlus className="mr-1" /> Add
        </button>
      </div>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div
            key={i}
            className="flex justify-between items-center bg-gray-100 p-2 rounded"
          >
            <span>{item}</span>
            <button
              onClick={() => removeItem(i)}
              className="text-red-500 hover:text-red-700"
            >
              <FaTrash />
            </button>
          </div>
        ))}
      </div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder={`Add ${title}`}
        className="mt-2 w-full border p-2 rounded"
      />
    </div>
  );
};

export default VolunteerEditProfile;
