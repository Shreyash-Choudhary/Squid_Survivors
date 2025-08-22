import { FileText } from "lucide-react";
import PlaceholderPage from "../components/PlaceholderPage";

const Results = () => {
  return (
    <PlaceholderPage
      title="Prescription Analysis"
      description="Get instant, plain-language explanations of your prescriptions with AI-powered analysis and interactive chatbot support for all your medication questions."
      icon={<FileText className="h-12 w-12 text-white" />}
      comingSoonFeatures={[
        "AI-powered prescription document analysis and OCR",
        "Plain-language explanations of complex medical terms",
        "Interactive chatbot for medication Q&A",
        "Drug usage instructions and timing guidance",
        "Comprehensive side effects information",
        "Dietary restrictions and food interaction warnings",
        "Multilingual support for global accessibility",
        "Voice-to-text input for hands-free interaction"
      ]}
    />
  );
};

export default Results;
