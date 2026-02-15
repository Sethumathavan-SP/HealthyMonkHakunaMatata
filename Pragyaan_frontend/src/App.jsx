import {BrowserRouter, Route, Routes} from "react-router-dom"
import {Toaster} from "react-hot-toast";

// Tailwind config and fonts
import './App.css'
import './Fonts.css'

// Pages
import Register from "./Pages/Register.jsx"
import Login from "./Pages/Login.jsx";
import Home from "./Pages/Home.jsx";
import UploadReport from "./Pages/UploadReport.jsx";

function App() {
    return (
        <>
            <Toaster position="top-center" reverseOrder={false} />
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/home" element={<Home/>}/>
                    <Route path="/register" element={<Register/>}/>
                    <Route path="/login" element={<Login/>}/>
                    <Route path="/uploadReport" element={<UploadReport/>}/>
                </Routes>
            </BrowserRouter>
        </>
    )
}

export default App
