import React from 'react';
import { jobs } from './data';
import { MapPin, DollarSign, Briefcase, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const JobPortal = () => {
  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      {jobs.map((job, i) => (
        <motion.div 
          key={job.id}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
          className="glass-card"
          style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
        >
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }} className="job-card-header">
            <div style={{ 
              width: '64px', 
              height: '64px', 
              background: 'white', 
              borderRadius: '12px', 
              display: 'grid', 
              placeItems: 'center',
              padding: '12px'
            }}>
              <img src={job.logo} alt={job.company} style={{ maxWidth: '100%', maxHeight: '100%' }} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{job.title}</h3>
              <p style={{ color: 'var(--primary)', fontWeight: '600', marginBottom: '0.5rem' }}>{job.company}</p>
              <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <MapPin size={14} /> {job.location}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <DollarSign size={14} /> {job.salary}
                </span>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '1rem' }} className="job-card-actions">
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {job.tags.map(tag => (
                <span key={tag} style={{ 
                  background: 'rgba(255,255,255,0.05)', 
                  padding: '0.25rem 0.75rem', 
                  borderRadius: '100px', 
                  fontSize: '0.75rem',
                  border: '1px solid var(--border)'
                }}>
                  {tag}
                </span>
              ))}
            </div>
            <button style={{
              background: 'var(--primary)',
              color: 'white',
              padding: '0.6rem 1.25rem',
              borderRadius: '8px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              Apply Now <ExternalLink size={16} />
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default JobPortal;
