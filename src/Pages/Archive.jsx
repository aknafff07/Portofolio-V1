import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabase";
import { Code, Award, Boxes, ArrowLeft, ChevronRight } from "lucide-react";
import CardProject from "../components/CardProject";
import Certificate from "../components/Certificate";
import TechStackIcon from "../components/TechStackIcon";

const techStacks = [
  { icon: "html.svg", language: "HTML" },
  { icon: "css.svg", language: "CSS" },
  { icon: "javascript.svg", language: "JavaScript" },
  { icon: "go.svg", language: "Golang" },
  { icon: "python.svg", language: "Python" },
  { icon: "laravel.svg", language: "Laravel" },
  { icon: "php.svg", language: "PHP"},
  { icon: "tailwind.svg", language: "Tailwind CSS" },
  { icon: "reactjs.svg", language: "ReactJS" },
  { icon: "vite.svg", language: "Vite" },
  { icon: "nodejs.svg", language: "Node JS" },
  { icon: "bootstrap.svg", language: "Bootstrap" },
  { icon: "firebase.svg", language: "Firebase" },
  { icon: "MUI.svg", language: "Material UI" },
  { icon: "vercel.svg", language: "Vercel" },
  { icon: "SweetAlert.svg", language: "SweetAlert2" },
];

const Archive = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("projects");
  const [projects, setProjects] = useState([]);
  const [certificates, setCertificates] = useState([]);

  const fetchData = useCallback(async () => {
    try {
      const cachedProjects = localStorage.getItem("projects");
      const cachedCertificates = localStorage.getItem("certificates");

      if (cachedProjects && cachedCertificates) {
        setProjects(JSON.parse(cachedProjects));
        setCertificates(JSON.parse(cachedCertificates));
      }

      const [projectsResponse, certificatesResponse] = await Promise.all([
        supabase.from("projects").select("*").order("id", { ascending: true }),
        supabase.from("certificates").select("*").order("id", { ascending: false }),
      ]);

      if (projectsResponse.data) {
        setProjects(projectsResponse.data);
        localStorage.setItem("projects", JSON.stringify(projectsResponse.data));
      }
      if (certificatesResponse.data) {
        setCertificates(certificatesResponse.data);
        localStorage.setItem("certificates", JSON.stringify(certificatesResponse.data));
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchData();
  }, [fetchData]);

  const tabs = [
    { id: "projects", label: "Projects", icon: Code, count: projects.length },
    { id: "certificates", label: "Certificates", icon: Award, count: certificates.length },
    { id: "tech", label: "Tech Stack", icon: Boxes, count: techStacks.length },
  ];

  return (
    <div className="min-h-screen bg-[#030014] text-white pt-24 pb-12 px-[5%] md:px-[10%] relative overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header / Back Button */}
        <div className="flex items-center space-x-4 mb-8">
          <button
            onClick={() => navigate("/")}
            className="group inline-flex items-center space-x-2 px-4 py-2 bg-white/5 backdrop-blur-md rounded-xl text-white/90 hover:bg-white/10 transition-all duration-300 border border-white/10 hover:border-white/20"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </button>
          <div className="flex items-center space-x-2 text-white/50 text-sm">
            <span>Home</span>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white/90">Archive</span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="w-full md:w-64 shrink-0">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 sticky top-28">
              <h2 className="text-xl font-bold mb-6 px-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Archive
              </h2>
              <div className="flex flex-col gap-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 ${
                        isActive
                          ? "bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 text-white shadow-lg shadow-purple-500/10"
                          : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={`w-5 h-5 ${isActive ? "text-purple-400" : ""}`} />
                        <span className="font-medium">{tab.label}</span>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${isActive ? "bg-purple-500/20 text-purple-300" : "bg-white/10 text-gray-500"}`}>
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 min-w-0">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 min-h-[60vh]">
              
              {/* Projects Grid */}
              {activeTab === "projects" && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 animate-fadeIn">
                  {projects.map((project, index) => (
                    <CardProject
                      key={project.id || index}
                      img={project.img || project.Img}
                      title={project.title || project.Title}
                      description={project.description || project.Description}
                      link={project.link || project.Link}
                      id={project.id}
                    />
                  ))}
                </div>
              )}

              {/* Certificates Grid */}
              {activeTab === "certificates" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
                  {certificates.map((certificate, index) => (
                    <Certificate key={certificate.id || index} ImgSertif={certificate.img || certificate.Img} />
                  ))}
                </div>
              )}

              {/* Tech Stack Grid */}
              {activeTab === "tech" && (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 animate-fadeIn">
                  {techStacks.map((stack, index) => (
                    <TechStackIcon key={index} TechStackIcon={stack.icon} Language={stack.language} />
                  ))}
                </div>
              )}

            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.5s ease-out forwards; }
      `}} />
    </div>
  );
};

export default Archive;