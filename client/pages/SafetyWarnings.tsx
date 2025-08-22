import { ShieldAlert } from "lucide-react";
import PlaceholderPage from "../components/PlaceholderPage";

const SafetyWarnings = () => {
  return (
    <PlaceholderPage
      title="Safety Warnings"
      description="Get comprehensive safety information including pregnancy warnings, pediatric safety, drug interactions, and contraindications for all your medications."
      icon={<ShieldAlert className="h-12 w-12 text-white" />}
      comingSoonFeatures={[
        "Pregnancy and breastfeeding safety classifications",
        "Pediatric dosing and safety guidelines",
        "Drug interaction checker with severity ratings",
        "Allergy and contraindication alerts",
        "Age-specific warnings and recommendations",
        "Emergency information and poison control contacts"
      ]}
    />
  );
};

export default SafetyWarnings;
