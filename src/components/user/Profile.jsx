import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../context/AuthContext";
import axiosInstance from "../../services/api";
import {
  UserIcon,
  PhoneIcon,
  IdentificationIcon,
  CameraIcon,
  TruckIcon,
} from "@heroicons/react/24/outline";
import defaultUserImg from "../../assets/default-user.png";

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [selectedImage, setSelectedImage] = useState(null);
  const [trucks, setTrucks] = useState([]);
  const [hasTruckData, setHasTruckData] = useState(false);

  useEffect(() => {
    const fetchTruckData = async () => {
      try {
        const response = await axiosInstance.get("truck/v1/my-trucks/");
        if (response.status === 200 && Array.isArray(response.data)) {
          setTrucks(response.data);
          setHasTruckData(true);
        }
      } catch (error) {
        if (error.response?.status === 403) {
          setHasTruckData(false);
        } else {
          console.error("Error fetching truck data:", error);
        }
      }
    };

    fetchTruckData();
  }, []);

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh] bg-gray-50 p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md border border-gray-100">
        <div className="flex flex-col items-center">
          {/* Profile Picture */}
          <div className="relative">
            <img
              src={selectedImage || user?.profile_pic || defaultUserImg}
              alt="Profile"
              className="h-32 w-32 rounded-full object-cover border-4 border-blue-100 shadow-md"
            />

            {/* Edit Icon Overlay */}
            <label
              htmlFor="profile-upload"
              className="absolute bottom-2 right-2 bg-blue-600 p-2 rounded-full cursor-pointer shadow-md hover:bg-blue-700 transition"
            >
              <CameraIcon className="h-4 w-4 text-white" />
              <input
                type="file"
                id="profile-upload"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </label>
          </div>

          {/* Name */}
          <h2 className="mt-4 text-2xl font-semibold text-gray-800">
            {user?.name || "No Name"}
          </h2>

          {/* Role */}
          <p className="text-gray-500 capitalize">{user?.user_type}</p>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 my-6"></div>

        {/* User Details */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <UserIcon className="h-5 w-5 text-blue-500" />
            <p className="text-gray-700">
              <span className="font-medium text-gray-600">Name: </span>
              {user?.name || "N/A"}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <PhoneIcon className="h-5 w-5 text-green-500" />
            <p className="text-gray-700">
              <span className="font-medium text-gray-600">Mobile: </span>
              {user?.mobile}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <IdentificationIcon className="h-5 w-5 text-purple-500" />
            <p className="text-gray-700">
              <span className="font-medium text-gray-600">User Type: </span>
              {user?.user_type}
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 my-6"></div>

        {/* Truck Info */}
        {hasTruckData && trucks.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <TruckIcon className="h-5 w-5 text-blue-500" />
              My Trucks
            </h3>

            <div className="space-y-3">
              {trucks.map((truck) => (
                <div
                  key={truck.id}
                  className="p-3 border border-gray-200 rounded-lg shadow-sm bg-gray-50 hover:bg-gray-100 transition"
                >
                  <p className="text-gray-800 font-medium">
                    {truck.truck_number.toUpperCase()}
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Loading Capacity:</span>{" "}
                    {truck.loading_weight} tons
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Type:</span>{" "}
                    {truck.truck_type || "N/A"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Divider */}
        <div className="border-t border-gray-200 my-6"></div>

        {/* Action Buttons */}
        <div className="flex justify-center">
          <button
            onClick={() => alert("Profile editing coming soon!")}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition shadow-sm"
          >
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
