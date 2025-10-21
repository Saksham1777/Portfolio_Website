import React, { useState } from 'react';
import './Projects.css';

// Your projects data
const projects = [
  {
    title: "RAG Pipeline",
    description: "A custom RAG project based on PDF and text files using the Google Gemini API model.",
    moreInfo:
      "This RAG system includes query decomposition, selection based on query type, chunk extraction, reranking, and math query bypass for faster small-model responses. It uses FAISS for vector retrieval and modular routing for better query handling. Integrated a fallback logic to skip the RAG chain for math queries, improving latency on smaller models like 1.1B parameter LLMs.",
    skills: ["Python", "Advanced RAG", "Google Gemini API", "FAISS Vector Search", "Reranking","Prompt Engineering"],
    image: "/rag-evolution.png",
  },
  {
    title: "Multi-Agent Fantasy World Creator",
    description:
      "A multi-agent AI system that uses LangGraph and LLMs to collaboratively build detailed fantasy worlds. Specialized agents work together to create rich, consistent content based on your ideas.",
    moreInfo:
      "This project managed the flow of information using a state graph, essentially acting as the conductor for these agents. This includes building an intelligent router that can analyze a user's intent and automatically delegate the task to the correct agent. Gained experience gain practical experience in managing conversation memory, which is crucial for making the AI feel coherent and context-aware over multiple interactions.",
    skills: ["Python", "LangGraph", "LangChain", "Multi-Agent Systems", "AI Orchestration"],
    image: "/agentic.webp",
  },
  {
    title: "AI-Powered Text-to-SQL and Analysis Agent",
    description:
      "An AI agent that converts user queries into SQL to extract and analyze complaint data, enabling natural, conversational access to databases.",
    moreInfo:
      "This project integrates ChatGPT prompting with a PostgreSQL backend to transform natural language queries into executable SQL statements. The system retrieves relevant customer and complaint records, performs automatic data interpretation, and provides analytical summaries — allowing users to interact with structured data through plain text input.",
    skills: ["Python", "PostgreSQL", "Text-to-SQL Generation", "Data Extraction & Automated Analysis"],
    image: "/agentic.webp",
  },
  {
    title: "Artificial Neural Network for National Election Voter Turnout Prediction",
    description:
      "Developed a neural network to predict voter turnout across Indian states using historical election data. The model analyzes voting trends and forecasts future participation patterns.",
    moreInfo:
      "Processed and encoded large-scale datasets, designed a multi-layer ANN with backpropagation, and optimized learning rates through experimentation. Achieved around 12% prediction error (MAE) while forecasting 2028 turnout trends. Visualized results across regions to interpret voting behavior patterns. This project emphasizes clean data pipelines and neural modeling proficiency.",
    skills: ["Python", "Neural Networks", "Predictive Modeling", "Data Preprocessing"],
    image: "/ann.webp",
  },
  {
    title: "Portfolio Website",
    description: "A responsive portfolio site built with React and custom CSS for minimal design.",
    moreInfo:
      "Designed to showcase projects, skills, and blogs in a fluid layout. Added smooth animations, hover effects, and SEO optimization for better discoverability.",
    skills: ["React", "CSS", "JavaScript"],
    image: "",
  },
];

// Reusable SkillWidget component
function SkillWidget({ skills }) {
  return (
    <div className="skill-widget">
      {skills && skills.length > 0 ? (
        skills.map((skill, idx) => (
          <span key={idx} className="skill-tag">{skill}</span>
        ))
      ) : (
        <span className="no-skills">No skills listed</span>
      )}
    </div>
  );
}

// ProjectCard component with expand-on-click
function ProjectCard({ proj }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`project-card ${expanded ? 'expanded' : ''}`}
      onClick={() => setExpanded(!expanded)}
      tabIndex={0}
    >
      {proj.image && (
        <img
          src={proj.image}
          alt={`${proj.title} preview`}
          className="project-image"
        />
      )}
      <h3>{proj.title}</h3>
      <p>{proj.description}</p>
      <div className="more-info">{proj.moreInfo}</div>
      <SkillWidget skills={proj.skills} />
    </div>
  );
}

// Main Projects component
const Projects = () => {
  return (
    <div className="projects-page">
      <h2>My Projects</h2>
      <div className="projects-flow">
        {projects.map((proj, idx) => (
          <ProjectCard key={idx} proj={proj} />
        ))}
      </div>
    </div>
  );
};

export default Projects;
