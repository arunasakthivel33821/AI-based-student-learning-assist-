import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import keyConcepts from "../../data/keyConcepts.json";

const subjects = Object.keys(keyConcepts);

export default function KeyConceptsPage() {
  const navigate = useNavigate();
  const [subject, setSubject] = useState(subjects[0] || "English Grammar");

  const topics = useMemo(() => keyConcepts[subject]?.topics || [], [subject]);

  return (
    <div>
      <div className="page-header-with-back">
        <button type="button" className="back-arrow-btn" onClick={() => navigate(-1)} aria-label="Go back">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>
        </button>
        <div>
          <h1>💡 Key Concepts</h1>
          <p className="muted">📘 Quick revision notes and formulas across subjects.</p>
        </div>
      </div>

      <section className="card">
        <div className="subjects-tabs" style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '10px' }}>
          {subjects.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSubject(s)}
              className={`btn ${subject === s ? 'btn-primary' : 'btn-secondary'}`}
              style={{ flexShrink: 0, borderRadius: 'var(--radius-xl)' }}
            >
              {s === 'English Grammar' && '📝 '}
              {s === 'Aptitude' && '🧮 '}
              {s === 'Logical & Reasoning' && '🧩 '}
              {s === 'General Knowledge' && '🌎 '}
              {s}
            </button>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>{subject}</h2>
        <div className="concept-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 'var(--spacing-md)' }}>
          {topics.map((topic, index) => (
            <article key={topic.title} className="concept-card">
              <div className="concept-header">
                <span className="concept-icon">
                  {['💡','⭐','🎯','✨','📌','🔍'][index % 6]}
                </span>
                <h3 className="concept-title">{topic.title}</h3>
              </div>
              
              <div className="concept-formula-box">
                <span className="formula-label">Key Formula / Rule:</span>
                <p className="concept-formula">{topic.formula}</p>
              </div>
              
              <div className="concept-example-box">
                <p className="concept-example">
                  <span className="example-label">Example:</span> {topic.example}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
