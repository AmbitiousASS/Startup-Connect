import {
  FileText,
  Briefcase,
  GraduationCap,
  Bot,
  MessageSquare,
  Target,
} from "lucide-react";

const aiFeatures = [
  {
    id: 1,
    title: "Resume Review",
    icon: FileText,
    description:
      "Upload your resume and receive AI-powered suggestions to improve ATS score and recruiter visibility.",
  },
  {
    id: 2,
    title: "Interview Preparation",
    icon: Briefcase,
    description:
      "Practice startup interview questions with instant AI feedback and explanations.",
  },
  {
    id: 3,
    title: "Skill Recommendation",
    icon: GraduationCap,
    description:
      "Discover which technical and soft skills you should learn for your dream internship.",
  },
  {
    id: 4,
    title: "Ask AI Mentor",
    icon: Bot,
    description:
      "Ask anything about careers, coding, internships, resumes, or startup culture.",
  },
  {
    id: 5,
    title: "Cover Letter Generator",
    icon: MessageSquare,
    description:
      "Generate personalized cover letters tailored to each internship opportunity.",
  },
  {
    id: 6,
    title: "Career Roadmap",
    icon: Target,
    description:
      "Receive a personalized roadmap based on your current skills and career goals.",
  },
];

export default aiFeatures;