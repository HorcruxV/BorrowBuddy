import { View } from "../App";
import UploadTab from "./tabs/UploadTab";
import QuestionsTab from "./tabs/QuestionsTab";
import TeacherTab from "./tabs/TeacherTab";
import StudentsTab from "./tabs/StudentsTab";
import AnalyticsTab from "./tabs/AnalyticsTab";

interface DashboardProps {
  activeTab: string;
  setActiveTab: (t: string) => void;
  setView: (v: View) => void;
}

export default function Dashboard({ activeTab, setActiveTab, setView }: DashboardProps) {
  return (
    <div className="min-h-screen px-6 py-6 max-w-7xl mx-auto">
      {activeTab === "upload" && <UploadTab setActiveTab={setActiveTab} />}
      {activeTab === "questions" && <QuestionsTab setView={setView} />}
      {activeTab === "teacher" && <TeacherTab />}
      {activeTab === "students" && <StudentsTab setView={setView} />}
      {activeTab === "analytics" && <AnalyticsTab />}
    </div>
  );
}
