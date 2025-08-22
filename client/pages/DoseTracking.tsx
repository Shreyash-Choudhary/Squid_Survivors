import { Clock } from "lucide-react";
import PlaceholderPage from "../components/PlaceholderPage";

const DoseTracking = () => {
  return (
    <PlaceholderPage
      title="Dose Tracking"
      description="Never miss a dose again! Track your medication schedule, set reminders, and monitor your adherence to treatment plans."
      icon={<Clock className="h-12 w-12 text-white" />}
      comingSoonFeatures={[
        "Smart medication reminders with customizable alerts",
        "Visual medication calendar with dose history",
        "Missed dose tracking and makeup recommendations",
        "Progress reports to share with your healthcare provider",
        "Multiple medication management for complex regimens",
        "Family member notifications for caregiving support"
      ]}
    />
  );
};

export default DoseTracking;
