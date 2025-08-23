import { useState } from "react";
import Tesseract from "tesseract.js";
import { useNavigate } from "react-router-dom";

function OCRApp() {
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(false);
    const [progress, setProgress] = useState(0);
    const navigate = useNavigate();

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setLoading(true);
        setText("");
        setProgress(0);

        try {
            // Run OCR
            const { data: { text } } = await Tesseract.recognize(file, "eng", {
                logger: (m) => {
                    if (m.status === "recognizing text") {
                        setProgress(Math.round(m.progress * 100));
                    }
                },
            });

            setText(text);

            // Send OCR text to backend
            const res = await fetch("http://localhost:5000/api/ocr", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text }),
            });

            const data = await res.json();
            console.log("Saved to DB:", data);

            if (data.success) {
                // Redirect to /results and pass the prescription
                navigate("/results", { state: { prescription: data.prescription } });
            }
        } catch (err) {
            console.error("OCR or save failed:", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6 max-w-xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">📝 OCR with Tesseract.js</h1>

            <input type="file" accept="image/*" onChange={handleImageUpload} />

            {loading && (
                <p className="mt-4 text-blue-600">
                    Processing... {progress}%
                </p>
            )}

            {text && (
                <div className="mt-6 bg-gray-100 p-4 rounded">
                    <h2 className="font-semibold">Extracted Text:</h2>
                    <pre className="whitespace-pre-wrap">{text}</pre>
                </div>
            )}
        </div>
    );
}

export default OCRApp;
