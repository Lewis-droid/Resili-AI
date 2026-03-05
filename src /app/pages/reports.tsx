import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { FileText, Download, BarChart3, TrendingUp, Eye } from "lucide-react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";

const shapFeatureImportance = [
  { feature: "Seismic Activity", importance: 0.28, avgImpact: 0.32 },
  { feature: "Weather Patterns", importance: 0.22, avgImpact: 0.25 },
  { feature: "Infrastructure Age", importance: 0.18, avgImpact: 0.20 },
  { feature: "Population Density", importance: 0.15, avgImpact: 0.12 },
  { feature: "Historical Events", importance: 0.10, avgImpact: 0.08 },
  { feature: "Social Sentiment", importance: 0.07, avgImpact: 0.03 },
];

const modelPerformance = [
  { metric: "Accuracy", CNN: 94, RF: 89, XGBoost: 92, SVM: 85 },
  { metric: "Precision", CNN: 93, RF: 87, XGBoost: 90, SVM: 83 },
  { metric: "Recall", CNN: 95, RF: 91, XGBoost: 94, SVM: 88 },
  { metric: "F1-Score", CNN: 94, RF: 89, XGBoost: 92, SVM: 85 },
];

const radarData = [
  { metric: "Accuracy", CNN: 94, Traditional_ML: 89 },
  { metric: "Speed", CNN: 78, Traditional_ML: 92 },
  { metric: "Interpretability", CNN: 65, Traditional_ML: 88 },
  { metric: "Scalability", CNN: 95, Traditional_ML: 75 },
  { metric: "Resource Usage", CNN: 60, Traditional_ML: 85 },
];

const reports = [
  {
    id: 1,
    title: "Monthly Risk Assessment Report",
    description: "Comprehensive analysis of disaster risks and mitigation strategies",
    date: "February 2026",
    format: ["PDF", "Excel"],
    size: "2.4 MB",
    status: "ready",
  },
  {
    id: 2,
    title: "ML Model Performance Analysis",
    description: "Detailed comparison of CNN, Random Forest, XGBoost, and SVM models",
    date: "February 2026",
    format: ["PDF"],
    size: "1.8 MB",
    status: "ready",
  },
  {
    id: 3,
    title: "Business Continuity Compliance Report",
    description: "Regulatory compliance and continuity planning effectiveness",
    date: "Q1 2026",
    format: ["PDF", "Excel"],
    size: "3.1 MB",
    status: "ready",
  },
  {
    id: 4,
    title: "Incident Response Timeline",
    description: "Detailed timeline of disaster events and response actions",
    date: "January-February 2026",
    format: ["PDF", "Excel"],
    size: "1.5 MB",
    status: "ready",
  },
  {
    id: 5,
    title: "Quarterly Executive Summary",
    description: "High-level overview for leadership and stakeholders",
    date: "Q1 2026",
    format: ["PDF"],
    size: "890 KB",
    status: "generating",
  },
];

export function Reports() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl">Reports & Analytics</h1>
        <Button className="bg-cyan-500 hover:bg-cyan-600 text-white">
          <FileText className="w-4 h-4 mr-2" />
          Generate Custom Report
        </Button>
      </div>

      {/* Downloadable Reports */}
      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle className="text-gray-100 flex items-center gap-2">
            <FileText className="w-5 h-5 text-cyan-400" />
            Available Reports
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {reports.map((report) => (
              <div
                key={report.id}
                className="bg-gray-800 rounded-lg p-4 border border-gray-700 hover:border-cyan-500/50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="text-gray-100">{report.title}</h4>
                      <Badge
                        variant="outline"
                        className={
                          report.status === "ready"
                            ? "text-green-400 border-green-400"
                            : "text-yellow-400 border-yellow-400"
                        }
                      >
                        {report.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-400 mb-3">{report.description}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>{report.date}</span>
                      <span>•</span>
                      <span>{report.size}</span>
                      <span>•</span>
                      <span>Formats: {report.format.join(", ")}</span>
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    {report.status === "ready" ? (
                      <>
                        {report.format.includes("PDF") && (
                          <Button size="sm" variant="outline" className="border-cyan-500 text-cyan-400 hover:bg-cyan-500/10">
                            <Download className="w-4 h-4 mr-1" />
                            PDF
                          </Button>
                        )}
                        {report.format.includes("Excel") && (
                          <Button size="sm" variant="outline" className="border-cyan-500 text-cyan-400 hover:bg-cyan-500/10">
                            <Download className="w-4 h-4 mr-1" />
                            Excel
                          </Button>
                        )}
                      </>
                    ) : (
                      <Button size="sm" variant="outline" disabled className="border-gray-600 text-gray-500">
                        Generating...
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* SHAP Explainability Dashboard */}
      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle className="text-gray-100 flex items-center gap-2">
            <Eye className="w-5 h-5 text-cyan-400" />
            SHAP Explainability Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4 p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
            <p className="text-sm text-gray-300">
              <span className="text-cyan-400">SHAP (SHapley Additive exPlanations)</span> values show how much each
              feature contributes to model predictions, providing transparency in AI decision-making.
            </p>
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={shapFeatureImportance} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis type="number" stroke="#9CA3AF" />
              <YAxis dataKey="feature" type="category" stroke="#9CA3AF" width={150} />
              <Tooltip
                contentStyle={{ backgroundColor: "#1F2937", border: "1px solid #374151", borderRadius: "8px" }}
                labelStyle={{ color: "#D1D5DB" }}
              />
              <Legend />
              <Bar dataKey="importance" fill="#22D3EE" name="Feature Importance" />
              <Bar dataKey="avgImpact" fill="#8B5CF6" name="Average Impact" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Model Performance Comparison */}
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-100 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-cyan-400" />
              Model Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={modelPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="metric" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{ backgroundColor: "#1F2937", border: "1px solid #374151", borderRadius: "8px" }}
                  labelStyle={{ color: "#D1D5DB" }}
                />
                <Legend />
                <Bar dataKey="CNN" fill="#22D3EE" />
                <Bar dataKey="RF" fill="#F59E0B" />
                <Bar dataKey="XGBoost" fill="#8B5CF6" />
                <Bar dataKey="SVM" fill="#EF4444" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Radar Comparison */}
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-100 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-cyan-400" />
              CNN vs Traditional ML
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#374151" />
                <PolarAngleAxis dataKey="metric" stroke="#9CA3AF" />
                <PolarRadiusAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{ backgroundColor: "#1F2937", border: "1px solid #374151", borderRadius: "8px" }}
                  labelStyle={{ color: "#D1D5DB" }}
                />
                <Legend />
                <Radar name="CNN" dataKey="CNN" stroke="#22D3EE" fill="#22D3EE" fillOpacity={0.5} />
                <Radar name="Traditional ML" dataKey="Traditional_ML" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.5} />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Key Insights */}
      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle className="text-gray-100">Key Analytics Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-cyan-400" />
                <h4 className="text-cyan-400">Best Model</h4>
              </div>
              <p className="text-2xl text-gray-100 mb-1">CNN</p>
              <p className="text-sm text-gray-400">94% overall accuracy in disaster prediction</p>
            </div>
            <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="w-5 h-5 text-green-400" />
                <h4 className="text-green-400">Top Feature</h4>
              </div>
              <p className="text-2xl text-gray-100 mb-1">Seismic Activity</p>
              <p className="text-sm text-gray-400">28% contribution to predictions</p>
            </div>
            <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-5 h-5 text-purple-400" />
                <h4 className="text-purple-400">Reports Generated</h4>
              </div>
              <p className="text-2xl text-gray-100 mb-1">47</p>
              <p className="text-sm text-gray-400">This quarter (Q1 2026)</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
