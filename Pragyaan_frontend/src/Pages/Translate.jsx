import { useState } from "react";
import axios from "axios";

export default function Translate() {
    const [text, setText] = useState("");
    const [translated, setTranslated] = useState("");
    const [sourceLang, setSourceLang] = useState("eng_Latn");
    const [targetLang, setTargetLang] = useState("hin_Deva");
    const [loading, setLoading] = useState(false);

    const languages = [
        { code: "eng_Latn", name: "English" },
        { code: "hin_Deva", name: "Hindi" },
        { code: "tam_Taml", name: "Tamil" },
        { code: "tel_Telu", name: "Telugu" },
        { code: "fra_Latn", name: "French" },
        { code: "spa_Latn", name: "Spanish" },
    ];

    const swapLanguages = () => {
        setSourceLang(targetLang);
        setTargetLang(sourceLang);
    };

    const handleTranslate = async () => {
        if (!text.trim()) return;

        setLoading(true);
        setTranslated("");

        try {
            const response = await axios.post(
                "http://localhost:5000/translate",
                {
                    text,
                    sourceLang,
                    targetLang,
                }
            );

            setTranslated(response.data.translation);
        } catch (error) {
            console.error(error);
            setTranslated("Error translating text.");
        }

        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center p-6">
            <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl p-8">
                <h1 className="text-3xl font-bold text-center mb-6">
                    🌍 AI Translator
                </h1>

                <div className="flex gap-4 mb-4 items-center">
                    <select
                        value={sourceLang}
                        onChange={(e) => setSourceLang(e.target.value)}
                        className="flex-1 p-3 border rounded-lg"
                    >
                        {languages.map((lang) => (
                            <option key={lang.code} value={lang.code}>
                                From: {lang.name}
                            </option>
                        ))}
                    </select>

                    <button
                        onClick={swapLanguages}
                        className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
                    >
                        ⇄
                    </button>

                    <select
                        value={targetLang}
                        onChange={(e) => setTargetLang(e.target.value)}
                        className="flex-1 p-3 border rounded-lg"
                    >
                        {languages.map((lang) => (
                            <option key={lang.code} value={lang.code}>
                                To: {lang.name}
                            </option>
                        ))}
                    </select>
                </div>

                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Enter text to translate..."
                    className="w-full h-32 p-4 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />

                <button
                    onClick={handleTranslate}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition duration-300"
                >
                    {loading ? "Translating..." : "Translate"}
                </button>

                <div className="mt-6 p-4 bg-gray-100 rounded-lg min-h-[100px] whitespace-pre-wrap">
                    {translated}
                </div>
            </div>
        </div>
    );
}