import React, { useContext, useState, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { Sparklines, SparklinesLine } from "react-sparklines";
import TextType from "../components/TextType"; // Typing effect

// Summary Card Component
const SummaryCard = ({ title, value, color }) => {
  const colorMap = {
    blue: "from-blue-200 to-blue-50 border-blue-300",
    red: "from-red-200 to-red-50 border-red-300",
    green: "from-green-200 to-green-50 border-green-300",
    purple: "from-purple-200 to-purple-50 border-purple-300",
  };
  const classes = colorMap[color] || "from-gray-200 to-gray-50 border-gray-300";

  return (
    <div
      className={`p-5 rounded-2xl shadow-md backdrop-blur-sm bg-gradient-to-br ${classes} hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300`}
    >
      <h3 className="text-gray-700 font-semibold">{title}</h3>
      <p className="text-2xl font-bold mt-1 text-gray-800">{value}</p>
    </div>
  );
};

// Greeting based on current hour
const getGreeting = (hour) => {
  if (hour >= 5 && hour < 12) return { greeting: "Good Morning", icon: "🌅" };
  if (hour >= 12 && hour < 17) return { greeting: "Good Afternoon", icon: "☀️" };
  if (hour >= 17 && hour < 20) return { greeting: "Good Evening", icon: "🌇" };
  return { greeting: "Good Night", icon: "🌙" };
};

const StudentDashboard = () => {
  const { submissions = [], currentStudent, setCurrentStudent } = useContext(AppContext);
  const [date, setDate] = useState(new Date());
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Student-specific data
  const studentsList = [...new Set(submissions.map((s) => s.student))];
  const studentSubs = submissions.filter(
    (sub) => sub.student.toLowerCase() === currentStudent.toLowerCase()
  );

  const rank = studentSubs.length
    ? studentSubs.sort((a, b) => b.score - a.score)[0].score
    : 0;
  const avgScore =
    studentSubs.reduce((acc, cur) => acc + (cur.score || 0), 0) /
    (studentSubs.length || 1);
  const avgPlagiarism =
    studentSubs.reduce((acc, cur) => acc + (cur.plagiarism || 0), 0) /
    (studentSubs.length || 1);

  // Calendar events
  const events = studentSubs.map((sub) => ({
    date: new Date(sub.date),
    assignment: sub.assignment,
    score: sub.score,
    plagiarism: sub.plagiarism,
  }));

  const tileContent = ({ date, view }) => {
    if (view === "month") {
      const dayEvents = events.filter(
        (e) => e.date.toDateString() === date.toDateString()
      );
      return dayEvents.map((e, idx) => (
        <div
          key={idx}
          className={`text-xs text-white rounded px-1 my-1 truncate ${
            e.plagiarism > 20 ? "bg-red-500 animate-pulse" : "bg-green-500"
          }`}
        >
          {e.assignment} ({e.score}%)
        </div>
      ));
    }
    return null;
  };

  const greeting = getGreeting(currentTime.getHours());

  return (
    <div className="p-6">
      {/* Header: greeting + clock + typing effect */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">{greeting.icon}</span>
            <div>
              <h1 className="text-3xl font-bold text-blue-700">
                {greeting.greeting}!
              </h1>
              <p className="text-gray-700 text-sm">
                ⏰ {currentTime.toLocaleTimeString()}
              </p>
            </div>
          </div>

          {/* Typing effect: FAST */}
          <TextType
            text={[
              `Welcome, ${currentStudent || "Student"}! 👋`,
              "Hope you're having a great day! ☀️",
              "Check your latest assignments below 📚",
            ]}
            typingSpeed={50}       // very fast typing
               // very fast deleting
            pauseDuration={100}   // shorter pause between lines
            loop={false}            // keep looping the messages
            showCursor={true}
            cursorCharacter="|"
            className="text-2xl font-semibold text-indigo-600"
              textColors={["#6366F1", "#EC4899", "#10B981"]} 
          />
        </div>

        {/* Student selector */}
        {studentsList.length > 1 && (
          <select
            value={currentStudent}
            onChange={(e) => setCurrentStudent(e.target.value)}
            className="border rounded-lg px-3 py-2 shadow-sm"
          >
            {studentsList.map((s, idx) => (
              <option key={idx} value={s}>
                {s}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Main dashboard layout */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Panel */}
        <div className="flex-1 space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <SummaryCard title="Average Score" value={avgScore.toFixed(2)} color="blue" />
            <SummaryCard title="Average Plagiarism" value={avgPlagiarism.toFixed(2)} color="red" />
            <SummaryCard title="Total Submissions" value={studentSubs.length} color="green" />
            <SummaryCard title="Class Rank" value={`${rank} / ${studentSubs.length}`} color="purple" />
          </div>

          {/* Upload Section */}
          <div className="border rounded-lg p-6 bg-gray-50 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
            <h2 className="text-lg font-semibold text-gray-700">Upload New Assignment</h2>
            <a
              href="/upload"
              className="bg-blue-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-600 transition"
            >
              📤 New Upload
            </a>
          </div>

          {/* Submissions */}
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Your Submissions</h2>
          {studentSubs.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {studentSubs.map((sub) => {
                const scoreColor =
                  sub.score > 80 ? "text-green-600" : sub.score > 60 ? "text-yellow-500" : "text-red-500";
                const plagiarismColor = sub.plagiarism > 20 ? "text-red-500 animate-pulse" : "text-green-500";

                return (
                  <div
                    key={sub.id}
                    className="relative bg-white rounded-xl shadow-md hover:shadow-2xl p-5 transition-transform transform hover:-translate-y-2 hover:scale-[1.02] border border-gray-100"
                  >
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-semibold text-gray-800">{sub.assignment}</h3>
                      <span className={`text-sm font-medium ${plagiarismColor}`}>
                        {sub.plagiarism > 20 ? "⚠️ High Plagiarism" : "✅ Clean"}
                      </span>
                    </div>

                    <div className="mb-2">
                      <div className="flex justify-between text-sm text-gray-500 mb-1">
                        <span>Score</span>
                        <span className={`${scoreColor} font-semibold`}>{sub.score}%</span>
                      </div>
                      <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-3 rounded-full ${
                            sub.score > 80 ? "bg-green-500" : sub.score > 60 ? "bg-yellow-400" : "bg-red-400"
                          } transition-all duration-700`}
                          style={{ width: `${sub.score}%` }}
                        ></div>
                      </div>
                    </div>

                    {sub.history?.length > 0 && (
                      <div className="mb-2">
                        <span className="text-sm text-gray-500">Progress</span>
                        <Sparklines data={sub.history}>
                          <SparklinesLine color="#4F46E5" />
                        </Sparklines>
                      </div>
                    )}

                    <div className="mb-3">
                      <div className="flex justify-between text-sm text-gray-500 mb-1">
                        <span>Plagiarism</span>
                        <span className={`${plagiarismColor} font-semibold`}>{sub.plagiarism}%</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-2 rounded-full ${
                            sub.plagiarism > 20 ? "bg-red-500 animate-pulse" : "bg-green-400"
                          } transition-all duration-700`}
                          style={{ width: `${sub.plagiarism}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="relative group">
                      <p className="text-sm text-gray-500 italic truncate cursor-pointer">
                        💬 {sub.feedback || "No feedback yet"}
                      </p>
                      <div className="absolute z-10 hidden group-hover:block bg-gray-800 text-white text-xs rounded-lg p-2 w-48 left-1/2 transform -translate-x-1/2 mt-1 shadow-lg overflow-y-auto max-h-32">
                        {sub.feedback || "No feedback available."}
                      </div>
                    </div>

                    <div className="mt-3 text-xs text-gray-400 flex justify-between items-center">
                      <span className="text-gray-500">📅 {sub.date}</span>
                      {sub.score > 90 && <span className="text-yellow-400 text-lg animate-bounce">🏆</span>}
                    </div>

                    <div className="mt-3 text-right">
                      <a
                        href={`/results?assignment=${encodeURIComponent(sub.assignment)}`}
                        className="text-blue-600 hover:underline text-sm"
                      >
                        📄 View Feedback Report
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-gray-600 mb-8">No submissions yet.</p>
          )}
        </div>

        {/* Right Panel: Calendar */}
        <div className="w-full lg:w-1/3">
          <h2 className="text-xl font-semibold mb-3 text-gray-700">Assignment Calendar</h2>
          <Calendar
            onChange={setDate}
            value={date}
            tileContent={tileContent}
            className="rounded-lg shadow-lg border"
          />
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
