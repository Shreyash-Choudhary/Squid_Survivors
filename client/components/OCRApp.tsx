import { useState } from "react";
import Tesseract from "tesseract.js";

function OCRApp() {
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(false);
    const [progress, setProgress] = useState(0);

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setLoading(true);
        setText("");
        setProgress(0);

        // Run OCR
        Tesseract.recognize(file, "eng", {
            logger: (m) => {
                if (m.status === "recognizing text") {
                    setProgress(Math.round(m.progress * 100));
                }
            },
        })
            .then(({ data: { text } }) => {
                setText(text);
                // Send OCR text to backend
                fetch("/api/ocr", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ text }),
                })
                    .then((res) => res.json())
                    .then((data) => {
                        console.log("Saved to DB:", data);
                    });
            })
            .finally(() => setLoading(false));
    }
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
