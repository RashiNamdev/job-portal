import React from 'react';
import { companies } from './data';
import { motion } from 'framer-motion';
import { Info, Target, ListChecks, ShieldCheck } from 'lucide-react';

const CompanyGuide = () => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
      {companies.map((company, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.1 }}
          className="glass-card"
          style={{ padding: '2rem' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ 
              width: '48px', 
              height: '48px', 
              background: 'white', 
              borderRadius: '10px', 
              display: 'grid', 
              placeItems: 'center',
              padding: '8px'
            }}>
              <img src={company.logo} alt={company.name} style={{ maxWidth: '100%', maxHeight: '100%' }} />
            </div>
            <h3 style={{ fontSize: '1.5rem' }}>{company.name}</h3>
          </div>
          
          <div style={{ display: 'grid', gap: '1.25rem' }}>
            <section>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', marginBottom: '0.5rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                <Target size={16} /> Exam Pattern
              </h4>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>{company.pattern}</p>
            </section>
            
            <section>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--secondary)', marginBottom: '0.5rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                <ListChecks size={16} /> Syllabus
              </h4>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>{company.syllabus}</p>
            </section>
            
            <section>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent)', marginBottom: '0.5rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                <ShieldCheck size={16} /> Eligibility
              </h4>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>{company.eligibility}</p>
            </section>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default CompanyGuide;
