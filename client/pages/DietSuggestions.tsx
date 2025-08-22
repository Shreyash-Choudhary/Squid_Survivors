import { Apple } from "lucide-react";
import PlaceholderPage from "../components/PlaceholderPage";

const DietSuggestions = () => {
  return (
    <PlaceholderPage
      title="Diet Suggestions"
      description="Learn what foods to eat or avoid while taking your medications. Get personalized dietary recommendations to optimize medication effectiveness."
      icon={<Apple className="h-12 w-12 text-white" />}
      comingSoonFeatures={[
        "Medication-specific dietary restrictions and recommendations",
        "Food-drug interaction warnings and timing guidance",
        "Nutritional support suggestions for medication side effects",
        "Meal timing recommendations for optimal absorption",
        "Alternative food options for restricted diets",
        "Integration with popular diet tracking applications"
      ]}
    />
  );
};

export default DietSuggestions;
