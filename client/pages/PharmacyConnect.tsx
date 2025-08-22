import { Store } from "lucide-react";
import PlaceholderPage from "../components/PlaceholderPage";

const PharmacyConnect = () => {
  return (
    <PlaceholderPage
      title="Pharmacy Connect"
      description="Seamlessly connect with pharmacies to order your prescribed medications online with competitive pricing and home delivery options."
      icon={<Store className="h-12 w-12 text-white" />}
      comingSoonFeatures={[
        "Integration with major pharmacy chains and online retailers",
        "Price comparison across multiple pharmacies",
        "Prescription transfer and refill automation",
        "Insurance coverage verification and copay estimates",
        "Home delivery scheduling and tracking",
        "Generic substitution recommendations for cost savings"
      ]}
    />
  );
};

export default PharmacyConnect;
