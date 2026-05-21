import React from 'react';
import { Layers, CheckCircle2, Circle, Flame } from 'lucide-react';
import { Task } from '../services/api';

interface StatsProps {
  tasks: Task[];
}

export const Stats: React.FC<StatsProps> = ({ tasks }) => {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const activeTasks = totalTasks - completedTasks;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="stats-grid">
      <div className="glass-card stat-card">
        <div className="stat-info">
          <span className="stat-value">{totalTasks}</span>
          <span className="stat-label">Total Engine Tasks</span>
        </div>
        <div className="stat-icon-wrapper">
          <Layers size={22} />
        </div>
      </div>

      <div className="glass-card stat-card stat-completed">
        <div className="stat-info">
          <span className="stat-value">{completedTasks}</span>
          <span className="stat-label">Resolved Nodes</span>
        </div>
        <div className="stat-icon-wrapper" style={{ color: 'hsl(var(--accent-success))' }}>
          <CheckCircle2 size={22} />
        </div>
      </div>

      <div className="glass-card stat-card stat-pending">
        <div className="stat-info">
          <span className="stat-value">{activeTasks}</span>
          <span className="stat-label">Pending Executions</span>
        </div>
        <div className="stat-icon-wrapper" style={{ color: 'hsl(var(--accent-secondary))' }}>
          <Circle size={22} />
        </div>
      </div>

      <div className="glass-card stat-card" style={{ position: 'relative' }}>
        <div className="stat-info" style={{ width: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span className="stat-value" style={{ fontSize: '1.6rem' }}>{completionRate}%</span>
            <Flame size={20} style={{ color: completionRate === 100 ? 'hsl(var(--accent-success))' : 'hsl(var(--accent-primary))' }} />
          </div>
          <span className="stat-label" style={{ marginBottom: '0.5rem' }}>Completion Rate</span>
          <div style={{ width: '100%', height: '6px', background: 'hsl(var(--border-muted))', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{
              width: `${completionRate}%`,
              height: '100%',
              background: 'linear-gradient(90deg, hsl(var(--accent-primary)) 0%, hsl(var(--accent-secondary)) 100%)',
              borderRadius: '3px',
              transition: 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
            }} />
          </div>
        </div>
      </div>
    </div>
  );
};
