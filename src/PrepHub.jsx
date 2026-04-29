import React, { useState } from 'react';
import { prepTracks } from './data';
import { motion } from 'framer-motion';
import { Calculator, Cpu, Users, BookMarked } from 'lucide-react';

const PrepHub = () => {
  const [activeTab, setActiveTab] = useState('aptitude');

  const icons = {
    aptitude: <Calculator />,
    technical: <Cpu />,
    hr: <Users />
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem', justifyContent: 'center' }}>
        {Object.keys(prepTracks).map(key => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            style={{
              padding: '0.75rem 1.5rem',
              borderRadius: '12px',
              background: activeTab === key ? 'var(--primary)' : 'var(--surface-hover)',
              color: activeTab === key ? 'white' : 'var(--text-muted)',
              fontWeight: '600',
              textTransform: 'capitalize',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'all 0.3s ease'
            }}
          >
            {icons[key]} {key}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {prepTracks[activeTab].map((item, i) => (
          <motion.div
            key={i}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card"
            style={{ padding: '1.5rem' }}
          >
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <BookMarked size={20} className="text-primary" />
              {item.title}
            </h3>
            {item.topics ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {item.topics.map(topic => (
                  <span key={topic} style={{ 
                    padding: '0.4rem 0.8rem', 
                    background: 'rgba(99, 102, 241, 0.1)', 
                    borderRadius: '6px',
                    fontSize: '0.85rem',
                    color: 'var(--primary)'
                  }}>
                    {topic}
                  </span>
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>{item.content}</p>
            )}
            <button style={{ 
              marginTop: '1.5rem', 
              width: '100%', 
              padding: '0.75rem', 
              border: '1px solid var(--border)',
              borderRadius: '8px',
              fontSize: '0.9rem',
              fontWeight: '600',
              color: 'var(--text-muted)'
            }}>View Full Notes</button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PrepHub;
