import { Settings as SettingsIcon } from "lucide-react";
import PlaceholderPage from "../components/PlaceholderPage";

const Settings = () => {
  return (
    <PlaceholderPage
      title="Settings"
      description="Customize your app experience with language preferences, notification settings, accessibility options, and privacy controls."
      icon={<SettingsIcon className="h-12 w-12 text-white" />}
      comingSoonFeatures={[
        "Multi-language support (English, Hindi, Spanish, and more)",
        "Customizable notification preferences and timing",
        "Accessibility options for visual and hearing impairments",
        "Privacy and data sharing controls",
        "Healthcare provider connection and data sharing",
        "Emergency contact configuration and medical ID setup"
      ]}
    />
  );
};

export default Settings;
