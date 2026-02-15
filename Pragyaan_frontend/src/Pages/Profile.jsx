import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import profilePic from "../assets/profile.png"
import useAuth from "../Hooks/useAuth"

export default function Profile({ show, onClose, onSave }) {

    const { user, setUser } = useAuth();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        profilePic: "",
    });

    useEffect(() => {
    if (user?.id) {
        setFormData({
            name: user.name || "",
            email: user.email || "",
            phone: user.phone || "",
            profilePic: user.profilePic || "",
        });
    }
}, [user]);


    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleCancel = () => {
    setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
    });
    onClose();
};

    const handleSave = () => {
        if (!formData.name || !formData.email || !formData.phone) {
            toast.error("Please fill in all required fields", {
                duration: 2000,
                style: {
                    background: "#ef4444",
                    color: "#fff",
                    borderRadius: "12px",
                    padding: "14px 18px",
                },
            });
            return;
        }

        onSave(formData);

        toast.success("Profile updated successfully 🎉", {
            duration: 3000,
            style: {
                background: "#4f46e5",
                color: "#fff",
                borderRadius: "12px",
                padding: "14px 18px",
            },
        });

        onClose();
    };

    if (!show) return null;

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[70] flex items-center justify-center"
                    onClick={handleCancel}
                >
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-[600px] bg-slate-900 border border-white/10 rounded-3xl shadow-2xl p-8 max-h-[90vh] overflow-y-auto"
                    >

                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-semibold text-white">Edit Profile</h2>
                            <button
                                onClick={handleCancel}
                                className="text-gray-400 hover:text-white text-2xl transition-colors"
                            >
                                ×
                            </button>
                        </div>

                        <div className="flex justify-center mb-8">
                            <div className="relative">
                                <div className="w-32 h-32 rounded-full p-1 bg-gray-800 border border-gray-700">
                                    <img
                                        src={formData.profilePic || profilePic}
                                        alt="Profile"
                                        className="w-full h-full object-cover rounded-full border-4 border-slate-900"
                                    />
                                    <button className="absolute bottom-0 right-0 bg-indigo-500 text-white p-2 rounded-full hover:bg-indigo-600 transition shadow-lg border-2 border-slate-900">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-5">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full bg-black/20 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent placeholder-gray-600 transition-all"
                                    placeholder="Enter your full name"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full bg-black/20 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent placeholder-gray-600 transition-all"
                                    placeholder="Enter your email"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Phone
                                </label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full bg-black/20 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent placeholder-gray-600 transition-all"
                                    placeholder="Enter your phone number"
                                />
                            </div>
                        </div>

                        <div className="flex gap-4 mt-8">
                            <button
                                onClick={handleCancel}
                                className="flex-1 py-3 border border-white/10 rounded-xl font-semibold text-gray-300 hover:bg-white/5 transition duration-200"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSave}
                                className="flex-1 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-500/20 transition duration-200 transform hover:scale-[1.02]"
                            >
                                Save Changes
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}