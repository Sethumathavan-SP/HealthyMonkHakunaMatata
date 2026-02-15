import { motion } from "framer-motion";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

export default function Sidebar({
    showProfileExpanded,
    onProfileClick,
    profilePic
}) {

    const navigate = useNavigate();

    const handleLogout = () => {

        Cookies.remove("token", { path: "/" });
        Cookies.remove("user", { path: "/" });

        sessionStorage.clear();

        navigate("/login", { replace: true });
    };


    return (
        <>
            {!showProfileExpanded && (

                <motion.div
                    initial={{ x: 0 }}
                    animate={{ x: 0 }}
                    exit={{ x: "100%" }}
                    className="w-64 bg-slate-900 border-l border-white/10 shadow-2xl flex flex-col justify-between p-6 relative z-20"
                >

                    <div className="text-center relative z-10">

                        <div className="bg-blue-600 h-20 w-20 rounded-2xl mx-auto flex items-center justify-center shadow-lg">
                            <span className="text-white text-3xl font-bold">
                                H+
                            </span>
                        </div>

                        <h2 className="mt-4 text-xl font-bold text-white">
                            HealthMonk
                        </h2>

                    </div>


                    <div className="flex flex-col gap-4 relative z-10">

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={onProfileClick}
                            className="flex items-center gap-3 bg-white/5 border border-white/10 text-white py-3 px-4 rounded-xl font-semibold hover:bg-white/10 transition"
                        >

                            <img
                                src={profilePic}
                                alt="Profile"
                                className="h-8 w-8 rounded-full object-cover"
                            />

                            Profile

                        </motion.button>



                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleLogout}
                            className="bg-red-500/10 border border-red-500/20 text-red-200 py-3 rounded-xl font-semibold hover:bg-red-500/20 hover:text-white transition"
                        >

                            Logout

                        </motion.button>


                    </div>


                </motion.div>

            )}
        </>
    );

}
