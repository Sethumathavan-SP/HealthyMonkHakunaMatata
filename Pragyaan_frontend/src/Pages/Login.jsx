import { useState, useEffect } from "react";
import { FaEye, FaEyeSlash, FaArrowRight } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import Api from "../Api";
import { useNavigate, Link } from "react-router-dom";
import useAuth from "../Hooks/useAuth";

export default function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [sPassword, setSPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [emailFocused, setEmailFocused] = useState(false);
    const [passwordFocused, setPasswordFocused] = useState(false);
    const { user, setUser } = useAuth();

    useEffect(() => {
        if (user.id) {
            navigate("/home");
        }
    }, [user]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!email || !password) {
            toast.error("Please enter email and password 🚫", {
                style: {
                    background: "#1F2937",
                    color: "#fff",
                    borderRadius: "12px",
                    padding: "16px",
                    fontSize: "14px",
                },
            });
            return;
        }

        setLoading(true);

        setTimeout(() => {
            setLoading(false);

            Api.post("/auth/login", {
                email,
                password,
            })
                .then((response) => {
                    if (response.data.id) {
                        toast.success("Welcome back! 🎉", {
                            duration: 3000,
                            style: {
                                background: "#667eea",
                                color: "#fff",
                                borderRadius: "12px",
                                padding: "16px",
                                fontSize: "14px",
                            },
                        });

                        // Store user data in context
                        setUser({
                            id: response.data.id,
                            name: response.data.name,
                            email: response.data.email,
                            phone: response.data.phone,
                        });

                        // Also store in localStorage for easy access
                        localStorage.setItem('user_id', response.data.id);
                        localStorage.setItem('user_name', response.data.name);
                        localStorage.setItem('user_email', response.data.email);

                        navigate("/home");
                    }
                })
                .catch((error) => {
                    toast.error(error.response?.data?.detail || "Login failed", {
                        style: {
                            background: "#1F2937",
                            color: "#fff",
                            borderRadius: "12px",
                            padding: "16px",
                            fontSize: "14px",
                        },
                    });
                });
        }, 1500);
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.6,
                when: "beforeChildren",
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: "easeOut" }
        },
    };

    return (
        <div className="flex w-full min-h-screen font-sans bg-gray-50 overflow-hidden">
            <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="hidden md:flex w-1/2 bg-slate-900 relative items-center justify-center overflow-hidden"
            >
                <div className="absolute inset-0 bg-gradient-to-tl from-slate-900 via-[#0f172a] to-[#312e81] opacity-90"></div>
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-10"></div>

                <motion.div
                    animate={{ scale: [1, 1.2, 1], rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[20%] right-[10%] w-[400px] h-[400px] bg-pink-500/30 rounded-full blur-[100px]"
                />
                <motion.div
                    animate={{ scale: [1, 0.9, 1], x: [0, -30, 0] }}
                    transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-[20%] left-[10%] w-[300px] h-[300px] bg-indigo-500/30 rounded-full blur-[80px]"
                />

                <div className="relative z-10 text-white max-w-lg px-12 text-center">
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                    >
                        <h1 className="text-4xl font-bold mb-4">Welcome to HealthMonk</h1>
                        <p className="text-lg text-gray-200 mb-6">Sign in to access your account</p>
                    </motion.div>
                </div>
            </motion.div>

            <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-white overflow-y-auto">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="w-full max-w-md space-y-8"
                >
                    <motion.div variants={itemVariants} className="text-center md:text-left">
                        <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">
                            Sign In
                        </h2>
                        <p className="mt-3 text-gray-500">
                            Please enter your details to sign in.
                        </p>
                    </motion.div>

                    <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                        <motion.div variants={itemVariants} className="space-y-6">
                            <div className="group">
                                <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">
                                    Email Address
                                </label>
                                <div className={`relative transition-all duration-300 ${emailFocused ? 'transform scale-[1.01]' : ''}`}>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        onFocus={() => setEmailFocused(true)}
                                        onBlur={() => setEmailFocused(false)}
                                        className="block w-full px-4 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#667eea] focus:bg-white focus:ring-4 focus:ring-purple-500/10 transition-all duration-300"
                                        placeholder="name@example.com"
                                    />
                                    <div className={`absolute bottom-0 left-0 h-0.5 bg-[#667eea] transition-all duration-300 ${emailFocused ? 'w-full' : 'w-0'}`}></div>
                                </div>
                            </div>

                            <div className="group">
                                <div className="flex items-center justify-between mb-2 ml-1">
                                    <label className="block text-sm font-semibold text-gray-700">
                                        Password
                                    </label>
                                    <Link
                                        to="/forgotPassword"
                                        className="text-sm font-medium text-[#667eea] hover:text-[#764ba2] transition-colors"
                                    >
                                        Forgot password?
                                    </Link>
                                </div>
                                <div className={`relative transition-all duration-300 ${passwordFocused ? 'transform scale-[1.01]' : ''}`}>
                                    <input
                                        type={!sPassword ? "password" : "text"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        onFocus={() => setPasswordFocused(true)}
                                        onBlur={() => setPasswordFocused(false)}
                                        className="block w-full px-4 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#667eea] focus:bg-white focus:ring-4 focus:ring-purple-500/10 transition-all duration-300 pr-12"
                                        placeholder="Enter your password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setSPassword(!sPassword)}
                                        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#667eea] transition-colors duration-200 focus:outline-none"
                                    >
                                        {sPassword ? <FaEye size={20} /> : <FaEyeSlash size={20} />}
                                    </button>
                                    <div className={`absolute bottom-0 left-0 h-0.5 bg-[#667eea] transition-all duration-300 ${passwordFocused ? 'w-full' : 'w-0'}`}></div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div variants={itemVariants} className="pt-2">
                            <motion.button
                                type="submit"
                                disabled={loading}
                                whileHover={{ scale: 1.02, boxShadow: "0 10px 25px -5px rgba(102, 126, 234, 0.4)" }}
                                whileTap={{ scale: 0.98 }}
                                className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-base font-bold rounded-2xl text-white bg-gradient-to-r from-[#667eea] to-[#764ba2] hover:to-[#5a3ea8] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#667eea] disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 overflow-hidden"
                            >
                                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>

                                <AnimatePresence mode="wait">
                                    {loading ? (
                                        <motion.div
                                            key="loading"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            className="flex items-center gap-2"
                                        >
                                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            <span>Processing...</span>
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="text"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            className="flex items-center gap-2"
                                        >
                                            Sign In
                                            <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.button>
                        </motion.div>

                        <motion.p variants={itemVariants} className="mt-8 text-center text-sm text-gray-500">
                            Don't have an account?{' '}
                            <Link to="/register" className="font-bold text-[#667eea] hover:text-[#764ba2] transition-colors">
                                Create an account
                            </Link>
                        </motion.p>
                    </form>
                </motion.div>
            </div>

            <style jsx>{`
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
        </div>
    );
}
