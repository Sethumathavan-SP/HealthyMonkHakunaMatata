import { useState, useEffect } from "react";

export default function AutoTranslator() {
    const [selectedLanguage, setSelectedLanguage] = useState("en");
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const languages = [
        { code: "en", name: "English", flag: "🇬🇧" },
        { code: "hi", name: "Hindi", flag: "🇮🇳" },
        { code: "es", name: "Spanish", flag: "🇪🇸" },
        { code: "fr", name: "French", flag: "🇫🇷" },
        { code: "de", name: "German", flag: "🇩🇪" },
        { code: "zh-CN", name: "Chinese", flag: "🇨🇳" },
        { code: "ja", name: "Japanese", flag: "🇯🇵" },
        { code: "ko", name: "Korean", flag: "🇰🇷" },
        { code: "ar", name: "Arabic", flag: "🇸🇦" },
        { code: "pt", name: "Portuguese", flag: "🇵🇹" },
        { code: "ru", name: "Russian", flag: "🇷🇺" },
        { code: "ta", name: "Tamil", flag: "🇮🇳" },
        { code: "te", name: "Telugu", flag: "🇮🇳" },
        { code: "bn", name: "Bengali", flag: "🇧🇩" },
    ];

    useEffect(() => {
        // Initialize only once
        const initGoogle = () => {
            if (window.google?.translate?.TranslateElement) {
                new window.google.translate.TranslateElement(
                    {
                        pageLanguage: 'en',
                        includedLanguages: languages.map(l => l.code).join(','),
                        layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE
                    },
                    'google_translate_element'
                );
            }
        };

        if (!window.googleTranslateElementInit) {
            window.googleTranslateElementInit = initGoogle;

            const script = document.createElement('script');
            script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
            document.body.appendChild(script);
        }

        // Add styles
        const style = document.createElement('style');
        style.textContent = `
            .goog-te-banner-frame { display: none !important; }
            .goog-te-balloon-frame { display: none !important; }
            body { top: 0 !important; }
            #google_translate_element { display: none !important; }
            .skiptranslate { display: none !important; }
        `;
        document.head.appendChild(style);

        return () => style.remove();
    }, []);

    const changeLanguage = (langCode) => {
        // Try to find the select element
        let attempts = 0;
        const maxAttempts = 10;

        const tryChange = () => {
            const frame = document.querySelector('.goog-te-menu-frame');
            const select = document.querySelector('select.goog-te-combo');

            if (select) {
                select.value = langCode;
                select.dispatchEvent(new Event('change'));
                console.log('Language changed to:', langCode);
            } else if (attempts < maxAttempts) {
                attempts++;
                setTimeout(tryChange, 500);
            }
        };

        tryChange();
        setSelectedLanguage(langCode);
        setDropdownOpen(false);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <div id="google_translate_element"></div>

            <div className="relative">
                <button
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-3 transition-all hover:scale-105"
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                    <span className="text-xl">🌍</span>
                    <span className="font-semibold">
                        {languages.find(l => l.code === selectedLanguage)?.name}
                    </span>
                </button>

                {dropdownOpen && (
                    <div className="absolute bottom-full mb-2 right-0 bg-[#1a1a2e] border border-gray-700 rounded-xl shadow-2xl w-64 max-h-80 overflow-y-auto">
                        {languages.map(lang => (
                            <button
                                key={lang.code}
                                onClick={() => changeLanguage(lang.code)}
                                className={`w-full px-4 py-3 text-left hover:bg-gray-800 flex items-center gap-3 text-white transition-colors ${
                                    selectedLanguage === lang.code ? 'bg-gray-800 border-l-4 border-blue-500' : ''
                                }`}
                            >
                                <span className="text-2xl">{lang.flag}</span>
                                <span>{lang.name}</span>
                                {selectedLanguage === lang.code && (
                                    <span className="ml-auto text-blue-400">✓</span>
                                )}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
