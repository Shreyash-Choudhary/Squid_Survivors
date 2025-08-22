import { ReactNode } from "react";
import { Construction, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

interface PlaceholderPageProps {
  title: string;
  description: string;
  icon: ReactNode;
  comingSoonFeatures?: string[];
}

const PlaceholderPage = ({ title, description, icon, comingSoonFeatures }: PlaceholderPageProps) => {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Button 
        variant="outline" 
        onClick={() => navigate(-1)}
        className="mb-4"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back
      </Button>

      <div className="text-center space-y-6">
        <div className="flex justify-center">
          <div className="bg-gradient-to-r from-blue-500 to-green-500 p-6 rounded-full">
            {icon}
          </div>
        </div>
        
        <div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">{title}</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">{description}</p>
        </div>
      </div>

      <Card className="bg-gradient-to-br from-orange-50 to-yellow-50 border-orange-200">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Construction className="h-12 w-12 text-orange-500" />
          </div>
          <CardTitle className="text-2xl text-orange-700">Coming Soon!</CardTitle>
          <CardDescription className="text-lg text-orange-600">
            This feature is currently under development and will be available soon.
          </CardDescription>
        </CardHeader>
        
        {comingSoonFeatures && (
          <CardContent>
            <div className="bg-white rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Planned Features:</h3>
              <ul className="space-y-2">
                {comingSoonFeatures.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        )}
      </Card>

      <Card className="bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <CardContent className="p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Want this feature prioritized?</h2>
          <p className="text-blue-100 mb-6">
            Let us know what features matter most to you! Your feedback helps us build the app you need.
          </p>
          <Button 
            variant="secondary" 
            className="bg-white text-blue-600 hover:bg-blue-50"
            onClick={() => navigate("/")}
          >
            Return to Home
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default PlaceholderPage;
