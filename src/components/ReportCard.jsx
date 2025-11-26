import { useState } from "react";

function Reports() {
  const [selectedReport, setSelectedReport] = useState(0);

  const reports = [
    {
      id: 1,
      title: "Cultural Studies",
      date: "2024-01-15",
      status: "approved",
      plagiarism: 8,
      grade: 85,
      wordCount: 1250,
      readingLevel: "College",
      grammarScore: 92,
      structureScore: 88,
      originalityScore: 92,
      detailedFeedback: {
        strengths: [
          "Clear thesis statement and well-structured arguments",
          "Excellent use of scientific evidence and data",
          "Strong conclusion that ties together main points",
          "Proper citation format throughout"
        ],
        improvements: [
          "Consider adding more recent research studies",
          "Some paragraphs could be more concise",
          "Minor grammatical errors in paragraph 3"
        ],
        rubricScores: {
          "Content Knowledge": 90,
          "Critical Thinking": 85,
          "Writing Quality": 82,
          "Research & Citations": 88,
          "Organization": 85
        }
      }
    },
    {
      id: 2,
      title: "COA",
      date: "2024-01-12",
      status: "rejected",
      plagiarism: 35,
      grade: null,
      wordCount: 2100,
      readingLevel: "Graduate",
      grammarScore: 78,
      structureScore: 65,
      originalityScore: 35,
      detailedFeedback: {
        strengths: [
          "Comprehensive coverage of AI topics",
          "Good technical understanding demonstrated"
        ],
        improvements: [
          "Significant plagiarism detected - requires major revision",
          "Need more original analysis and interpretation",
          "Better paraphrasing of source material required",
          "Improve citation practices"
        ],
        rubricScores: {
          "Content Knowledge": 75,
          "Critical Thinking": 45,
          "Writing Quality": 60,
          "Research & Citations": 30,
          "Organization": 70
        }
      }
    }
  ];

  const currentReport = reports[selectedReport];

  const downloadReport = () => {
    alert("Report downloaded as PDF!");
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Detailed Reports</h1>
          <p className="text-gray-600 mt-1">Comprehensive analysis and feedback for your assignments</p>
        </div>
        <button
          onClick={downloadReport}
          className="inline-flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors"
        >
          <span>📥</span>
          <span>Download PDF</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Report List */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-4 py-3 border-b border-gray-200">
              <h2 className="font-medium text-gray-900">Available Reports</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {reports.map((report, index) => (
                <button
                  key={report.id}
                  onClick={() => setSelectedReport(index)}
                  className={`w-full text-left px-4 py-4 hover:bg-gray-50 transition-colors ${
                    selectedReport === index ? "bg-blue-50 border-r-2 border-blue-600" : ""
                  }`}
                >
                  <h3 className="font-medium text-gray-900 text-sm mb-1">{report.title}</h3>
                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span>{report.date}</span>
                    <span className={report.grade ? "text-blue-600" : "text-red-600"}>
                      {report.grade ? `${report.grade}%` : "Rejected"}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Detailed Report */}
        <div className="lg:col-span-3 space-y-6">
          {/* Report Header */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{currentReport.title}</h2>
                <p className="text-gray-600">Submitted on {currentReport.date}</p>
              </div>
              <span
                className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                  currentReport.status === "approved"
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {currentReport.status}
              </span>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{currentReport.grade || "N/A"}</div>
                <div className="text-sm text-gray-600">Overall Grade</div>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className={`text-2xl font-bold ${currentReport.plagiarism > 20 ? "text-red-600" : "text-green-600"}`}>
                  {currentReport.plagiarism}%
                </div>
                <div className="text-sm text-gray-600">Plagiarism</div>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">{currentReport.wordCount}</div>
                <div className="text-sm text-gray-600">Words</div>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">{currentReport.readingLevel}</div>
                <div className="text-sm text-gray-600">Reading Level</div>
              </div>
            </div>
          </div>

          {/* Analysis Scores */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">📊 Analysis Scores</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600 mb-1">{currentReport.grammarScore}</div>
                <div className="text-sm font-medium text-blue-900">Grammar & Style</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-3xl font-bold text-green-600 mb-1">{currentReport.structureScore}</div>
                <div className="text-sm font-medium text-green-900">Structure & Flow</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-3xl font-bold text-purple-600 mb-1">{currentReport.originalityScore}</div>
                <div className="text-sm font-medium text-purple-900">Originality</div>
              </div>
            </div>
          </div>

          {/* Rubric Scores */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">📋 Rubric Assessment</h3>
            <div className="space-y-4">
              {Object.entries(currentReport.detailedFeedback.rubricScores).map(([criterion, score]) => (
                <div key={criterion} className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">{criterion}</span>
                  <div className="flex items-center space-x-3">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          score >= 80 ? "bg-green-500" : score >= 60 ? "bg-yellow-500" : "bg-red-500"
                        }`}
                        style={{ width: `${score}%` }}
                      ></div>
                    </div>
                    <span className="font-bold text-gray-900 w-8">{score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Detailed Feedback */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Strengths */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-green-900 mb-4 flex items-center space-x-2">
                <span>✅</span>
                <span>Strengths</span>
              </h3>
              <ul className="space-y-2">
                {currentReport.detailedFeedback.strengths.map((strength, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span className="text-gray-700">{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Areas for Improvement */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-orange-900 mb-4 flex items-center space-x-2">
                <span>🔧</span>
                <span>Areas for Improvement</span>
              </h3>
              <ul className="space-y-2">
                {currentReport.detailedFeedback.improvements.map((improvement, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-orange-600 mt-1">•</span>
                    <span className="text-gray-700">{improvement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={downloadReport}
              className="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              <span>📥</span>
              <span>Download Full Report</span>
            </button>
            <button className="inline-flex items-center space-x-2 bg-gray-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-700 transition-colors">
              <span>📧</span>
              <span>Email Report</span>
            </button>
            <button className="inline-flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors">
              <span>🖨️</span>
              <span>Print Report</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reports;
