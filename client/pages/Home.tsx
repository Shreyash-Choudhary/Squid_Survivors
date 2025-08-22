import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, Camera, FileText, Sparkles, Shield, Users, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Home = () => {
  const [isDragOver, setIsDragOver] = useState(false);
  const navigate = useNavigate();

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      // Process the uploaded file here
      console.log("File uploaded:", files[0]);
      // Navigate to results page
      navigate("/results");
    }
  };

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (event: React.DragEvent) => {
    event.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    setIsDragOver(false);
    const files = event.dataTransfer.files;
    if (files && files.length > 0) {
      console.log("File dropped:", files[0]);
      navigate("/results");
    }
  };

  const features = [
    {
      icon: FileText,
      title: "Plain Language Explanations",
      description: "Complex medical terms translated into simple, understandable language"
    },
    {
      icon: Shield,
      title: "Safety First",
      description: "Get warnings about drug interactions, pregnancy safety, and side effects"
    },
    {
      icon: Users,
      title: "Family Care",
      description: "Manage medications for elderly parents and children with family mode"
    },
    {
      icon: Heart,
      title: "Personalized Care",
      description: "Tailored advice based on your health profile and dietary needs"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-6 py-12">
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-r from-blue-500 to-green-500 p-4 rounded-full">
            <Sparkles className="h-12 w-12 text-white" />
          </div>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
          Decoding Doctor Speak
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Transform confusing medical prescriptions into clear, understandable guidance. 
          Upload your prescription and get instant explanations in simple language.
        </p>
      </div>

      {/* Upload Section */}
      <Card className="max-w-2xl mx-auto border-2 border-dashed border-blue-200 bg-gradient-to-br from-blue-50 to-green-50">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-blue-700">Upload Your Prescription</CardTitle>
          <CardDescription className="text-lg">
            Drag and drop your medical document or take a photo to get started
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* File Upload Area */}
          <div
            className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all ${
              isDragOver 
                ? "border-blue-400 bg-blue-100" 
                : "border-blue-300 bg-white hover:border-blue-400 hover:bg-blue-50"
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <input
              type="file"
              accept="image/*,.pdf,.doc,.docx"
              onChange={handleFileUpload}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <Upload className="h-16 w-16 text-blue-400 mx-auto mb-4" />
            <p className="text-lg font-semibold text-gray-700 mb-2">
              Drop your prescription here
            </p>
            <p className="text-gray-500">
              Supports PDF, images (JPG, PNG), and document files
            </p>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700 text-white h-14"
              onClick={() => document.querySelector('input[type="file"]')?.click()}
            >
              <Upload className="h-5 w-5 mr-2" />
              Choose File
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white h-14"
              onClick={() => navigate("/pill-identifier")}
            >
              <Camera className="h-5 w-5 mr-2" />
              Scan Prescription
            </Button>
          </div>

          <p className="text-sm text-gray-500 text-center">
            Your medical information is processed securely and privately
          </p>
        </CardContent>
      </Card>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow bg-white">
              <CardContent className="pt-6">
                <div className="bg-gradient-to-r from-blue-500 to-green-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Access */}
      <Card className="bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <CardContent className="p-8">
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-bold">Need Help Now?</h2>
            <p className="text-blue-100 text-lg">
              Access our most popular features instantly
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-6">
              <Button 
                variant="secondary" 
                onClick={() => navigate("/pill-identifier")}
                className="bg-white text-blue-600 hover:bg-blue-50"
              >
                Identify Pill
              </Button>
              <Button 
                variant="secondary" 
                onClick={() => navigate("/dose-tracking")}
                className="bg-white text-blue-600 hover:bg-blue-50"
              >
                Track Doses
              </Button>
              <Button 
                variant="secondary" 
                onClick={() => navigate("/safety-warnings")}
                className="bg-white text-blue-600 hover:bg-blue-50"
              >
                Safety Check
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Home;
