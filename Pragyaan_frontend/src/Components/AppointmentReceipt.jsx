import { motion, AnimatePresence } from "framer-motion";

export default function AppointmentReceipt({ show, onClose, bookingDetails }) {
    if (!bookingDetails) return null;

    // Default to Medium Risk if Unknown or missing
    const severity = (!bookingDetails.severity || bookingDetails.severity === 'Unknown')
        ? 'Medium Risk'
        : bookingDetails.severity;

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[70] flex items-center justify-center"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0, y: 50 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.8, opacity: 0, y: 50 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-[450px] bg-gradient-to-b from-[#1a1f2e] to-[#0B0F19] border border-gray-700 rounded-3xl shadow-2xl overflow-hidden"
                    >
                        {/* Success Header */}
                        <div className="bg-gradient-to-r from-green-600/20 to-blue-600/20 border-b border-green-500/30 p-6 text-center">
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                                className="w-16 h-16 bg-green-500 rounded-full mx-auto mb-4 flex items-center justify-center"
                            >
                                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                </svg>
                            </motion.div>
                            <h2 className="text-2xl font-bold text-white mb-1">Appointment Confirmed!</h2>
                            <p className="text-gray-400 text-sm">Your appointment has been successfully scheduled</p>
                        </div>

                        {/* Receipt Body */}
                        <div className="p-8">
                            {/* Dotted line separator */}
                            <div className="border-t-2 border-dashed border-gray-700 mb-6"></div>

                            {/* Appointment Details */}
                            <div className="space-y-5">
                                {/* Doctor Name */}
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">Doctor</p>
                                        <p className="text-white font-semibold text-lg">{bookingDetails.doctor_name}</p>
                                    </div>
                                </div>

                                {/* Department */}
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                        </svg>
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">Department</p>
                                        <p className="text-white font-semibold">{bookingDetails.department}</p>
                                    </div>
                                </div>

                                {/* Severity */}
                                <div className="flex items-start gap-3">
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${severity.toLowerCase().includes('high')
                                        ? 'bg-red-500/20'
                                        : severity.toLowerCase().includes('medium')
                                            ? 'bg-yellow-500/20'
                                            : 'bg-green-500/20'
                                        }`}>
                                        <svg className={`w-5 h-5 ${severity.toLowerCase().includes('high')
                                            ? 'text-red-400'
                                            : severity.toLowerCase().includes('medium')
                                                ? 'text-yellow-400'
                                                : 'text-green-400'
                                            }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">Severity</p>
                                        <p className={`font-semibold ${severity.toLowerCase().includes('high')
                                            ? 'text-red-400'
                                            : severity.toLowerCase().includes('medium')
                                                ? 'text-yellow-400'
                                                : 'text-green-400'
                                            }`}>{severity}</p>
                                    </div>
                                </div>

                                {/* Appointment ID */}
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 bg-gray-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
                                        </svg>
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">Appointment ID</p>
                                        <p className="text-white font-mono font-semibold">#{bookingDetails.appointment_id}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Dotted line separator */}
                            <div className="border-t-2 border-dashed border-gray-700 my-6"></div>

                            {/* Info Note */}
                            <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 mb-6">
                                <div className="flex gap-3">
                                    <svg className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <p className="text-gray-300 text-sm">
                                        We will notify you via email and SMS with further details about your appointment.
                                    </p>
                                </div>
                            </div>

                            {/* Close Button */}
                            <button
                                onClick={onClose}
                                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl"
                            >
                                Close
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
