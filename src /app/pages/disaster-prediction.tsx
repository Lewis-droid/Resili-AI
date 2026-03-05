import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Upload, FileImage, Activity, Brain } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Progress } from "../components/ui/progress";

const mlModels = [
  { name: "Random Forest", accuracy: 0.89, precision: 0.87, recall: 0.91, f1Score: 0.89 },
  { name: "XGBoost", accuracy: 0.92, precision: 0.90, recall: 0.94, f1Score: 0.92 },
  { name: "SVM", accuracy: 0.85, precision: 0.83, recall: 0.88, f1Score: 0.85 },
  { name: "CNN", accuracy: 0.94, precision: 0.93, recall: 0.95, f1Score: 0.94 },
];

const riskClassifications = [
  { category: "Earthquake", level: "High", probability: 0.78, confidence: 0.92 },
  { category: "Flood", level: "Moderate", probability: 0.45, confidence: 0.87 },
  { category: "Hurricane", level: "Low", probability: 0.15, confidence: 0.95 },
  { category: "Wildfire", level: "Moderate", probability: 0.52, confidence: 0.89 },
];

const cnnFeatures = [
  { id: 1, name: "Ground Displacement", intensity: 85 },
  { id: 2, name: "Cloud Formation", intensity: 62 },
  { id: 3, name: "Temperature Anomaly", intensity: 73 },
  { id: 4, name: "Vegetation Stress", intensity: 48 },
  { id: 5, name: "Infrastructure Density", intensity: 91 },
];

export function DisasterPrediction() {
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file.name);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl">Disaster Prediction</h1>
        <Badge variant="outline" className="text-cyan-400 border-cyan-400">
          CNN & ML Analysis
        </Badge>
      </div>

      {/* Upload Section */}
      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle className="text-gray-100 flex items-center gap-2">
            <Upload className="w-5 h-5 text-cyan-400" />
            Upload Data for Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="border-2 border-dashed border-gray-700 rounded-lg p-8 text-center hover:border-cyan-500/50 transition-colors">
            <input
              type="file"
              id="file-upload"
              className="hidden"
              accept=".jpg,.jpeg,.png,.tiff,.csv,.json"
              onChange={handleFileUpload}
            />
            <label htmlFor="file-upload" className="cursor-pointer">
              <FileImage className="w-12 h-12 mx-auto mb-4 text-gray-500" />
              <p className="text-gray-300 mb-2">
                Drop satellite imagery, sensor data, or logs here, or click to browse
              </p>
              <p className="text-sm text-gray-500">Supports: JPG, PNG, TIFF, CSV, JSON</p>
            </label>
            {uploadedFile && (
              <div className="mt-4 inline-flex items-center gap-2 bg-cyan-500/20 px-4 py-2 rounded-lg">
                <Activity className="w-4 h-4 text-cyan-400" />
                <span className="text-cyan-400">{uploadedFile}</span>
              </div>
            )}
          </div>
          <div className="flex gap-3 mt-4">
            <Button className="bg-cyan-500 hover:bg-cyan-600 text-white">Analyze with CNN</Button>
            <Button variant="outline" className="border-cyan-500 text-cyan-400 hover:bg-cyan-500/10">
              Run ML Models
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CNN Output Visualization */}
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-100 flex items-center gap-2">
              <Brain className="w-5 h-5 text-cyan-400" />
              CNN Feature Detection
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Heatmap Placeholder */}
            <div className="bg-gradient-to-br from-blue-900/40 via-purple-900/40 to-red-900/40 rounded-lg aspect-video flex items-center justify-center border border-gray-700">
              <div className="text-center">
                <Activity className="w-12 h-12 mx-auto mb-2 text-cyan-400" />
                <p className="text-gray-400 text-sm">CNN Activation Heatmap</p>
                <p className="text-xs text-gray-500 mt-1">Upload data to generate visualization</p>
              </div>
            </div>

            {/* Feature Intensities */}
            <div className="space-y-3">
              <h4 className="text-sm text-gray-400">Detected Features</h4>
              {cnnFeatures.map((feature) => (
                <div key={feature.id} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-300">{feature.name}</span>
                    <span className="text-cyan-400">{feature.intensity}%</span>
                  </div>
                  <Progress value={feature.intensity} className="bg-gray-800">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all"
                      style={{ width: `${feature.intensity}%` }}
                    />
                  </Progress>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Risk Classifications */}
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-100">Risk Classification Results</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {riskClassifications.map((risk, index) => (
              <div key={index} className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-200">{risk.category}</span>
                  <Badge
                    className={
                      risk.level === "High"
                        ? "bg-red-500/20 text-red-400 border-red-500/30"
                        : risk.level === "Moderate"
                        ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                        : "bg-cyan-500/20 text-cyan-400 border-cyan-500/30"
                    }
                  >
                    {risk.level}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Probability</span>
                    <span className="text-cyan-400">{(risk.probability * 100).toFixed(0)}%</span>
                  </div>
                  <Progress value={risk.probability * 100} className="bg-gray-700">
                    <div
                      className="h-full bg-cyan-500 transition-all"
                      style={{ width: `${risk.probability * 100}%` }}
                    />
                  </Progress>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Confidence</span>
                    <span className="text-gray-300">{(risk.confidence * 100).toFixed(0)}%</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* ML Model Comparison Table */}
      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle className="text-gray-100">ML Model Performance Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-gray-700 hover:bg-gray-800/50">
                <TableHead className="text-gray-400">Model</TableHead>
                <TableHead className="text-gray-400">Accuracy</TableHead>
                <TableHead className="text-gray-400">Precision</TableHead>
                <TableHead className="text-gray-400">Recall</TableHead>
                <TableHead className="text-gray-400">F1-Score</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mlModels.map((model, index) => (
                <TableRow key={index} className="border-gray-700 hover:bg-gray-800/50">
                  <TableCell className="text-gray-200">
                    <div className="flex items-center gap-2">
                      {model.name === "CNN" && <Brain className="w-4 h-4 text-cyan-400" />}
                      {model.name}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={
                        model.accuracy >= 0.9
                          ? "text-green-400 border-green-400"
                          : model.accuracy >= 0.85
                          ? "text-cyan-400 border-cyan-400"
                          : "text-yellow-400 border-yellow-400"
                      }
                    >
                      {(model.accuracy * 100).toFixed(1)}%
                    </Badge>
                  </TableCell>
                  <TableCell className="text-gray-300">{(model.precision * 100).toFixed(1)}%</TableCell>
                  <TableCell className="text-gray-300">{(model.recall * 100).toFixed(1)}%</TableCell>
                  <TableCell className="text-gray-300">{(model.f1Score * 100).toFixed(1)}%</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="mt-4 p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
            <p className="text-sm text-gray-300">
              <span className="text-cyan-400">Best Performance:</span> CNN model with 94% accuracy for disaster prediction
              based on satellite imagery and sensor fusion.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
