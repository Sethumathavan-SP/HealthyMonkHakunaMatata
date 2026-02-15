import { useState } from "react";

export default function UploadReport() {
    const [file, setFile] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!file) {
            alert("Please select a file first.");
            return;
        }

        console.log("Uploaded file:", file);
        // TODO: send file to backend using FormData
    };

    return (
        <div className="w-full min-h-screen bg-[#8392F2] flex items-center justify-center px-4">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md bg-white/95 rounded-2xl shadow-xl p-8 flex flex-col gap-6"
            >
                <h1 className="text-3xl font-semibold text-center">
                    Upload Report
                </h1>

                <input
                    type="file"
                    onChange={(e) => setFile(e.target.files[0])}
                    className="file:mr-4 file:py-2 file:px-4
                               file:rounded-lg file:border-0
                               file:text-sm file:font-semibold
                               file:bg-[#8392F2] file:text-white
                               file:cursor-pointer
                               hover:file:bg-[#6f7de8]
                               text-gray-700"
                />

                <button
                    type="submit"
                    className="bg-[#8392F2] text-white py-2 rounded-lg
                               font-semibold hover:bg-[#6f7de8]
                               transition duration-200"
                >
                    Upload
                </button>
            </form>
        </div>
    );
}
