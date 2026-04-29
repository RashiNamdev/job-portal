import React, { useState } from 'react';
import { dsaTopics } from './data';
import { CheckCircle2, Circle, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const DSASheet = () => {
  const [expanded, setExpanded] = useState(0);
  const [completed, setCompleted] = useState([]);

  const toggleComplete = (id) => {
    setCompleted(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      {dsaTopics.map((topic, index) => (
        <div key={index} className="glass" style={{ borderRadius: '16px', overflow: 'hidden' }}>
          <button 
            onClick={() => setExpanded(expanded === index ? -1 : index)}
            style={{
              width: '100%',
              padding: '1.5rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: expanded === index ? 'rgba(255,255,255,0.03)' : 'transparent'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ 
                background: 'var(--primary)', 
                width: '32px', 
                height: '32px', 
                borderRadius: '50%', 
                display: 'grid', 
                placeItems: 'center',
                fontSize: '0.875rem',
                fontWeight: 'bold'
              }}>{index + 1}</div>
              <span style={{ fontSize: '1.25rem', fontWeight: '600' }}>{topic.title}</span>
            </div>
            {expanded === index ? <ChevronUp /> : <ChevronDown />}
          </button>
          
          <AnimatePresence>
            {expanded === index && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                style={{ overflow: 'hidden' }}
              >
                <div style={{ padding: '0 1.5rem 1.5rem' }}>
                  <div style={{ display: 'grid', gap: '0.5rem' }}>
                    {topic.problems.map((prob) => (
                      <div 
                        key={prob.id}
                        style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'space-between',
                          padding: '1rem',
                          background: 'rgba(255,255,255,0.02)',
                          borderRadius: '8px',
                          border: '1px solid var(--border)'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          <button onClick={() => toggleComplete(prob.id)}>
                            {completed.includes(prob.id) ? 
                              <CheckCircle2 color="var(--accent)" fill="rgba(16, 185, 129, 0.1)" /> : 
                              <Circle color="var(--text-muted)" />
                            }
                          </button>
                          <span style={{ 
                            textDecoration: completed.includes(prob.id) ? 'line-through' : 'none',
                            color: completed.includes(prob.id) ? 'var(--text-muted)' : 'var(--text)'
                          }}>
                            {prob.name}
                          </span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          <span style={{ 
                            fontSize: '0.75rem', 
                            fontWeight: '600',
                            padding: '0.2rem 0.5rem',
                            borderRadius: '4px',
                            background: prob.difficulty === 'Easy' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                            color: prob.difficulty === 'Easy' ? 'var(--accent)' : '#f59e0b'
                          }}>
                            {prob.difficulty}
                          </span>
                          <a href={prob.link} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)' }}>
                            <ExternalLink size={18} />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
};

export default DSASheet;
