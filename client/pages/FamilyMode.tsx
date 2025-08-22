import { Users } from "lucide-react";
import PlaceholderPage from "../components/PlaceholderPage";

const FamilyMode = () => {
  return (
    <PlaceholderPage
      title="Family Mode"
      description="Coordinate care for your loved ones. Manage medications for elderly parents, children, and family members with shared oversight and reminders."
      icon={<Users className="h-12 w-12 text-white" />}
      comingSoonFeatures={[
        "Multi-user medication management dashboard",
        "Shared reminders and notifications for caregivers",
        "Child-safe medication explanations and dosing",
        "Elderly care coordination with simplified interfaces",
        "Emergency contact integration and alerts",
        "Medication adherence reports for healthcare providers"
      ]}
    />
  );
};

export default FamilyMode;
