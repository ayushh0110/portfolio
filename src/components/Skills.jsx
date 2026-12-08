import { useScrollReveal } from '../hooks/useScrollReveal';

const skills = [
  {
    icon: '🤖',
    title: 'AI / ML',
    tags: ['LLMs', 'Agentic AI', 'Fine-Tuning (LoRA/QLoRA)', 'Weight-Space Programming', 'Interpretability', 'Activation Steering', 'RAG', 'Tool/Function Calling', 'Model Evaluation', 'Transformers'],
  },
  {
    icon: '🧪',
    title: 'ML Frameworks',
    tags: ['PyTorch', 'HuggingFace Transformers', 'PEFT', 'TRL', 'bitsandbytes', 'llama.cpp', 'GGUF', 'FAISS', 'sentence-transformers', 'LangChain', 'Weights & Biases'],
  },
  {
    icon: '🐍',
    title: 'Languages',
    tags: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'Java', 'C', 'C++'],
  },
  {
    icon: '⚙️',
    title: 'Frameworks & APIs',
    tags: ['FastAPI', 'React', 'Next.js', 'Flask', 'Streamlit', 'Gradio', 'HuggingFace', 'Groq API', 'Gemini API'],
  },
  {
    icon: '☁️',
    title: 'Cloud & DevOps',
    tags: ['Docker', 'Kubernetes', 'AWS', 'GCP', 'Vercel', 'HuggingFace Spaces', 'Git', 'CI/CD'],
  },
  {
    icon: '📊',
    title: 'Data & Evaluation',
    tags: ['scikit-learn', 'NumPy', 'Pandas', 'Matplotlib', 'Ablation Studies', 'pytest'],
  },
];

const certifications = [
  {
    name: 'Claude Certified Architect — Foundations',
    issuer: 'Anthropic',
    date: 'Jul 2026',
    url: 'https://www.credly.com/badges/59a0efb7-1478-4f28-9ae0-64048df352d4/linked_in_profile',
  },
  {
    name: 'AWS Cloud Technical Essentials',
    issuer: 'Coursera',
    date: 'Apr 2024',
    url: 'https://www.coursera.org/account/accomplishments/certificate/KEUMR4SSUR6V',
  },
  {
    name: 'Google Cloud Fundamentals: Core Infrastructure',
    issuer: 'Coursera',
    date: 'Sep 2022',
    url: 'https://www.coursera.org/account/accomplishments/certificate/VZ3JG93MSGZM',
  },
  {
    name: 'Cloud Computing',
    issuer: 'NPTEL (IIT Kharagpur)',
    date: 'Apr 2023',
    url: 'https://archive.nptel.ac.in/content/noc/NOC23/SEM1/Ecertificates/106/noc23-cs42/Course/NPTEL23CS42S5448330904269776.jpg',
  },
  {
    name: 'Crash Course on Python',
    issuer: 'Coursera',
    date: 'Aug 2023',
    url: 'https://www.coursera.org/account/accomplishments/certificate/U8536KZU9XCS',
  },
  {
    name: 'React Basics',
    issuer: 'Coursera',
    date: 'Jun 2023',
    url: 'https://www.coursera.org/account/accomplishments/certificate/WWKKQS4J5PQR',
  },
];

export default function Skills() {
  const ref = useScrollReveal();

  return (
    <section id="skills" className="section" ref={ref}>
      <div className="container">
        <p className="section-label">What I work with</p>
        <h2 className="section-title">Technical <span className="grad-text">Skills</span></h2>
        <p className="section-subtitle">
          A curated stack built through real project experience — from agentic systems and model repair to production cloud deployments.
        </p>
        <div className="skills-grid">
          {skills.map((s, i) => (
            <div className="skill-card visible" key={s.title} style={{ animationDelay: `${i * 0.08}s` }}>
              <div className="skill-card-header">
                <span className="skill-icon">{s.icon}</span>
                <span className="skill-title">{s.title}</span>
              </div>
              <div className="skill-tags">
                {s.tags.map(t => <span key={t} className="skill-tag">{t}</span>)}
              </div>
            </div>
          ))}

          {/* Certifications card */}
          <div className="skill-card visible" style={{ animationDelay: `${skills.length * 0.08}s` }}>
            <div className="skill-card-header">
              <span className="skill-icon">📜</span>
              <span className="skill-title">Certifications</span>
            </div>
            <div className="cert-list">
              {certifications.map(c => (
                <a
                  key={c.name}
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  className="cert-item"
                >
                  <span className="cert-name">{c.name}</span>
                  <span className="cert-meta">{c.issuer} · {c.date}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
