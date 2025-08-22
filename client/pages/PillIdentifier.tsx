import { Pill } from "lucide-react";
import PlaceholderPage from "../components/PlaceholderPage";

const PillIdentifier = () => {
  return (
    <PlaceholderPage
      title="Pill Identifier"
      description="Snap a photo of any pill or medication to instantly identify the drug name, strength, manufacturer, and get detailed information about its uses."
      icon={<Pill className="h-12 w-12 text-white" />}
      comingSoonFeatures={[
        "AI-powered visual pill recognition technology",
        "Comprehensive database of medications and their appearances",
        "Instant drug information and usage guidelines",
        "Safety warnings and interaction alerts",
        "Expiration date verification and storage recommendations",
        "Unknown pill reporting for safety verification"
      ]}
    />
  );
};

export default PillIdentifier;
