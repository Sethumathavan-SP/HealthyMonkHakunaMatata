import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import api from "../Api";
import profilePic from "../assets/profile.png";
import Profile from "./Profile";
import ChatBot from "../Components/ChatBot/ChatBot";
import Sidebar from "../Components/SideBar/Sidebar";
import FileUploadComponent from "../Components/Dashboard/FileUpload";
import DynamicDashboard from "../Components/Dashboard/DynamicDashboard";
import AppointmentReceipt from "../Components/AppointmentReceipt";

export default function Home() {
    const navigate = useNavigate();
    const [file, setFile] = useState(null);
    const [reportResult, setReportResult] = useState(null);
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [showProfileExpanded, setShowProfileExpanded] = useState(false);
    const [showSymptomModal, setShowSymptomModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showReceiptModal, setShowReceiptModal] = useState(false);
    const [currentBooking, setCurrentBooking] = useState(null);
    const [symptomMode, setSymptomMode] = useState("form"); // "form" or "audio"
    const [isRecording, setIsRecording] = useState(false);
    const [audioBlob, setAudioBlob] = useState(null);
    const mediaRecorderRef = useRef(null);
    const audioChunksRef = useRef([]);

    const [profileData, setProfileData] = useState({
        name: "",
        email: "",
        phone: "",
        profilePic: "",
    });

    const [userHistory, setUserHistory] = useState([
        {
            id: 1,
            type: "report",
            date: "2026-02-10",
            severityScore: 6,
            summary: "Blood test results showing elevated glucose levels. Recommended dietary changes.",
            status: "completed"
        },
        {
            id: 2,
            type: "appointment",
            date: "2026-02-12",
            symptoms: "Persistent headache and fatigue",
            status: "completed"
        },
        {
            id: 3,
            type: "report",
            date: "2026-02-14",
            severityScore: 3,
            summary: "Chest X-ray results are normal. No abnormalities detected.",
            status: "completed"
        }
    ]);

    const [symptomForm, setSymptomForm] = useState({
        symptoms: "",
        duration: "",
        severity: "moderate",
        additionalNotes: "",
    });

    const handleJsonLoad = (jsonData) => {
        try {
            setDashboardData(jsonData);
            toast.success("Medical data loaded successfully!");

            // Check if this is EMR-specific data
            const isEMRData = jsonData.hasOwnProperty('risk_prediction') && jsonData.hasOwnProperty('emr_data');

            let severityScore = 5; // Default
            let summary = `Medical report loaded with ${Object.keys(jsonData).length} data sections`;

            if (isEMRData) {
                // Extract risk level for severity mapping
                const riskLevel = jsonData.risk_prediction?.level;

                // Map risk levels to severity scores (1-10 scale)
                const riskScoreMap = {
                    'Low Risk': 3,
                    'Medium Risk': 6,
                    'High Risk': 9
                };

                severityScore = riskScoreMap[riskLevel] || 5;

                // Create more descriptive summary for EMR uploads
                const patientAge = jsonData.emr_data?.patient_information?.age || 'Unknown';
                const symptomsCount = jsonData.emr_data?.clinical_entities?.symptoms?.length || 0;
                const conditionsCount = jsonData.emr_data?.clinical_entities?.conditions?.length || 0;

                summary = `EMR uploaded - ${riskLevel} detected. Patient age: ${patientAge}. ${symptomsCount} symptoms, ${conditionsCount} conditions identified.`;
            }

            const newHistoryItem = {
                id: Date.now(),
                type: "report",
                date: new Date().toISOString().split("T")[0],
                severityScore: severityScore,
                summary: summary,
                status: "completed",
            };

            setUserHistory((prev) => [newHistoryItem, ...prev]);
        } catch (error) {
            console.error(error);
            toast.error("Failed to load medical data");
        }
    };

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorderRef.current = new MediaRecorder(stream);
            audioChunksRef.current = [];

            mediaRecorderRef.current.ondataavailable = (event) => {
                audioChunksRef.current.push(event.data);
            };

            mediaRecorderRef.current.onstop = () => {
                const audioBlob = new Blob(audioChunksRef.current, { type: "audio/wav" });
                setAudioBlob(audioBlob);
            };

            mediaRecorderRef.current.start();
            setIsRecording(true);
            toast.success("Recording started...");
        } catch (error) {
            toast.error("Failed to access microphone.");
            console.error(error);
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current) {
            mediaRecorderRef.current.stop();
            mediaRecorderRef.current.stream.getTracks().forEach((track) => track.stop());
            setIsRecording(false);
            toast.success("Recording stopped.");
        }
    };

    const submitSymptoms = async () => {
        setLoading(true);

        try {
            // Get user_id from localStorage (assuming it's stored during login)
            const userId = localStorage.getItem('user_id') || 1; // Default to 1 for testing

            let symptoms = "";
            if (symptomMode === "audio" && audioBlob) {
                // For now, audio is not supported - fallback to text indication
                symptoms = "Patient provided audio description of symptoms";
                toast("Audio symptom description noted. Please type additional details if needed.");
            } else {
                symptoms = `${symptomForm.symptoms}. Duration: ${symptomForm.duration}. Severity: ${symptomForm.severity}. ${symptomForm.additionalNotes}`;
            }

            // Create a complete 5-step conversation to trigger appointment booking
            // The backend needs step_count=4 (5th step, 0-indexed) to complete booking
            const timingPreference = symptomForm.additionalNotes || "morning preferred";

            const history = [
                { role: "user", content: symptoms },  // Step 0: symptoms
                { role: "assistant", content: "How long have you been experiencing these symptoms?" },
                { role: "user", content: symptomForm.duration || "recently" },  // Step 1: duration
                { role: "assistant", content: "Would you like help booking an appointment?" },
                { role: "user", content: "yes" },  // Step 2: confirmation
                { role: "assistant", content: "What is your preferred timing for the appointment?" },
                { role: "user", content: timingPreference }  // Step 3: timing preference
            ];

            const response = await api.post("/api/chat/appointment/enhanced", {
                user_id: parseInt(userId),
                message: timingPreference,  // Final message to trigger step 4
                history: history
            });

            console.log("Appointment Response:", response.data);

            if (response.data.completed && response.data.booking_details) {
                const booking = response.data.booking_details;

                const newHistoryItem = {
                    id: Date.now(),
                    type: "appointment",
                    date: new Date().toISOString().split('T')[0],
                    symptoms: symptoms,
                    doctor: booking.doctor_name,
                    department: booking.department,
                    severity: booking.severity,
                    appointmentId: booking.appointment_id,
                    status: "scheduled"
                };
                setUserHistory([newHistoryItem, ...userHistory]);

                // Show receipt modal instead of toast
                setCurrentBooking(booking);
                setShowReceiptModal(true);
            } else {
                toast.success("Symptoms submitted successfully!");

                const newHistoryItem = {
                    id: Date.now(),
                    type: "appointment",
                    date: new Date().toISOString().split('T')[0],
                    symptoms: symptoms,
                    status: "pending"
                };
                setUserHistory([newHistoryItem, ...userHistory]);
            }

            setShowSymptomModal(false);

        } catch (error) {
            toast.error("Failed to submit symptoms. Please try again.");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        toast.success("Logged out successfully!");
        navigate("/login");
    };

    const handleEditProfile = () => {
        setShowProfileExpanded(false);
        setShowEditModal(true);
    };

    const handleSaveProfile = (updatedData) => {
        setProfileData(updatedData);
        setShowEditModal(false);
    };

    return (
        <div className="min-h-screen w-full bg-[#0B0F19] flex relative overflow-hidden font-sans text-white">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiMzMzQxNTUiIGZpbGwtb3BhY2l0eT0iMC4zIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20 pointer-events-none"></div>

            <div className="absolute top-0 left-0 right-0 h-[500px] bg-blue-900/10 blur-[150px] pointer-events-none"></div>

            <motion.div
                animate={{
                    width: showProfileExpanded ? "25%" : "calc(100% - 256px)"
                }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="p-10 overflow-y-auto relative z-10"
            >
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className={`font-bold text-white transition-all duration-300 tracking-tight ${showProfileExpanded ? "text-2xl" : "text-4xl"
                            }`}>
                            {showProfileExpanded ? "Dashboard" : "Health Overview"}
                        </h1>
                        <p className="text-gray-400 mt-2">Welcome back, {profileData.name.split(' ')[0]}</p>
                    </div>
                    {!showProfileExpanded && (
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setShowProfileExpanded(true)}
                            className="cursor-pointer p-1 rounded-full border border-gray-700 hover:border-blue-500 transition-colors bg-[#111827]"
                        >
                            <img
                                src={profilePic}
                                alt="Profile"
                                className="h-12 w-12 rounded-full object-cover"
                            />
                        </motion.div>
                    )}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-8"
                >
                    <FileUploadComponent onFileLoad={handleJsonLoad} />
                </motion.div>

                <AnimatePresence>
                    {dashboardData && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                            className="mb-8"
                        >
                            <DynamicDashboard data={dashboardData} />

                            {/* Book Appointment Button */}
                            <div className="mt-6 bg-[#111827] border border-gray-800 rounded-2xl p-6">
                                <button
                                    onClick={() => setShowSymptomModal(true)}
                                    className="w-full border border-gray-700 text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                    Book Follow-up Appointment
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>

            <Sidebar
                showProfileExpanded={showProfileExpanded}
                onProfileClick={() => setShowProfileExpanded(true)}
                onLogout={handleLogout}
                profilePic={profilePic}
            />

            <AnimatePresence>
                {showProfileExpanded && (
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 h-full w-[75%] bg-[#0B0F19] border-l border-gray-800 z-40 shadow-2xl overflow-y-auto"
                    >
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiMzMzQxNTUiIGZpbGwtb3BhY2l0eT0iMC4zIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20 pointer-events-none"></div>

                        <div className="min-h-full p-12 relative z-10">
                            <div className="w-full max-w-5xl mx-auto">
                                <motion.div
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="flex justify-end mb-8"
                                >
                                    <button
                                        onClick={() => setShowProfileExpanded(false)}
                                        className="text-gray-500 hover:text-white text-3xl transition-colors"
                                    >
                                        ×
                                    </button>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="flex gap-10 items-center mb-16"
                                >
                                    <motion.div
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ delay: 0.4 }}
                                        className="relative"
                                    >
                                        <div className="w-40 h-40 rounded-full border-4 border-[#1F2937] p-1">
                                            <img
                                                src={profilePic}
                                                alt="Profile"
                                                className="w-full h-full rounded-full object-cover"
                                            />
                                        </div>
                                        <button
                                            onClick={handleEditProfile}
                                            className="absolute bottom-2 right-2 bg-white text-black p-3 rounded-full hover:bg-gray-200 transition shadow-lg"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                                        </button>
                                    </motion.div>

                                    <div className="flex-1">
                                        <h2 className="text-4xl font-bold text-white mb-2">{profileData.name}</h2>
                                        <p className="text-gray-400 text-lg mb-6">{profileData.email}</p>

                                        <div className="flex gap-4">
                                            <div className="px-4 py-2 bg-[#1F2937] rounded-lg text-sm text-gray-300 border border-gray-700">
                                                Member since 2024
                                            </div>
                                            <div className="px-4 py-2 bg-[#1F2937] rounded-lg text-sm text-gray-300 border border-gray-700">
                                                {profileData.phone}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.6 }}
                                >

                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {showSymptomModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[60] flex items-center justify-center border-l-0"
                        onClick={() => setShowSymptomModal(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-[500px] bg-[#111827] border border-gray-800 rounded-2xl shadow-2xl p-8"
                        >
                            <div className="flex justify-between items-center mb-8">
                                <h2 className="text-2xl font-bold text-white">New Appointment</h2>
                                <button onClick={() => setShowSymptomModal(false)} className="text-gray-500 hover:text-white">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                </button>
                            </div>

                            <div className="flex bg-[#0B0F19] p-1 rounded-xl mb-6">
                                <button
                                    onClick={() => setSymptomMode("form")}
                                    className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${symptomMode === "form"
                                        ? "bg-gray-800 text-white shadow-md"
                                        : "text-gray-500 hover:text-gray-300"
                                        }`}
                                >
                                    Text Form
                                </button>
                                <button
                                    onClick={() => setSymptomMode("audio")}
                                    className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${symptomMode === "audio"
                                        ? "bg-gray-800 text-white shadow-md"
                                        : "text-gray-500 hover:text-gray-300"
                                        }`}
                                >
                                    Voice Recording
                                </button>
                            </div>

                            {symptomMode === "form" && (
                                <div className="space-y-4">
                                    <textarea
                                        value={symptomForm.symptoms}
                                        onChange={(e) => setSymptomForm({ ...symptomForm, symptoms: e.target.value })}
                                        className="w-full bg-[#0B0F19] border border-gray-700 rounded-xl p-4 text-white focus:outline-none focus:border-blue-500 placeholder-gray-600"
                                        rows="4"
                                        placeholder="Describe your symptoms in detail..."
                                    />
                                    <div className="grid grid-cols-2 gap-4">
                                        <input
                                            type="text"
                                            value={symptomForm.duration}
                                            onChange={(e) => setSymptomForm({ ...symptomForm, duration: e.target.value })}
                                            className="w-full bg-[#0B0F19] border border-gray-700 rounded-xl p-4 text-white focus:outline-none focus:border-blue-500 placeholder-gray-600"
                                            placeholder="Duration"
                                        />
                                        <select
                                            value={symptomForm.severity}
                                            onChange={(e) => setSymptomForm({ ...symptomForm, severity: e.target.value })}
                                            className="w-full bg-[#0B0F19] border border-gray-700 rounded-xl p-4 text-white focus:outline-none focus:border-blue-500"
                                        >
                                            <option value="mild">Mild</option>
                                            <option value="moderate">Moderate</option>
                                            <option value="severe">Severe</option>
                                        </select>
                                    </div>
                                </div>
                            )}

                            {symptomMode === "audio" && (
                                <div className="flex flex-col items-center py-8">
                                    <button
                                        onClick={isRecording ? stopRecording : startRecording}
                                        className={`w-20 h-20 rounded-full flex items-center justify-center transition-all ${isRecording ? "bg-red-500/20 text-red-500 animate-pulse" : "bg-blue-500/20 text-blue-500 hover:bg-blue-500/30"
                                            }`}
                                    >
                                        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                                            {isRecording
                                                ? <rect x="6" y="6" width="8" height="8" />
                                                : <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
                                            }
                                        </svg>
                                    </button>
                                    <p className="mt-4 text-gray-500">{isRecording ? "Recording... Click to stop" : "Click to start recording"}</p>
                                    {audioBlob && <p className="mt-2 text-green-500 font-medium">✓ Audio captured</p>}
                                </div>
                            )}

                            <button
                                onClick={submitSymptoms}
                                className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold transition-colors"
                            >
                                {loading ? "Functioning..." : "Submit & Book"}
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <Profile
                show={showEditModal}
                onClose={() => setShowEditModal(false)}
                profileData={profileData}
                onSave={handleSaveProfile}
            />

            <AppointmentReceipt
                show={showReceiptModal}
                onClose={() => setShowReceiptModal(false)}
                bookingDetails={currentBooking}
            />

            <ChatBot />
        </div>
    );
}
