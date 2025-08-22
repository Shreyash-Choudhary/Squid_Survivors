import { Shield } from "lucide-react";
import PlaceholderPage from "../components/PlaceholderPage";

const AlternateBrands = () => {
  return (
    <PlaceholderPage
      title="Alternate Brands"
      description="Discover generic alternatives and different brand options for your prescribed medications to help reduce costs while maintaining effectiveness."
      icon={<Shield className="h-12 w-12 text-white" />}
      comingSoonFeatures={[
        "Generic medication suggestions with cost comparisons",
        "Brand equivalency verification and safety information",
        "Insurance coverage analysis for different options",
        "Pharmacy availability checker for alternatives",
        "Doctor consultation recommendations for switches",
        "Bioequivalence data and switching guidelines"
      ]}
    />
  );
};

export default AlternateBrands;
