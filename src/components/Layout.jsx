import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import StudentDashboard from "./pages/StudentDashboard";
import InstructorDashboard from "./pages/InstructorDashboard";
import Upload from "./pages/Upload";
import PlagiarismResult from "./pages/PlagiarismResult";
import ReportCard from "./pages/ReportCard";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<StudentDashboard />} />
          <Route path="upload" element={<Upload />} />
           <Route path="Instructor" element={<InstructorDashboard />} />
          <Route path="results" element={<PlagiarismResult />} />
          <Route path="reports" element={<ReportCard />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
