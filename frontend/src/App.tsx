import React, { useState, useEffect } from 'react';
import { PlusCircle, Database, HardDrive, RefreshCw, Lock, ShieldAlert } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Stats } from './components/Stats';
import { TaskCard } from './components/TaskCard';
import { taskApi, Task, setAuthToken } from './services/api';
import { useAuth } from './context/AuthContext';

const LOCAL_SEED_TASKS: Task[] = [
  {
    id: 1,
    title: 'Explore Spring Boot API',
    description: 'Review the generated Spring Boot endpoints, JPA entity relationships, and H2 database configurations.',
    completed: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: 'Examine premium React UI',
    description: 'Inspect the responsive custom vanilla CSS design system, cards, glassmorphic layout, and transitions.',
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    title: 'Establish Full-Stack connection',
    description: 'Boot both backend and frontend servers to verify dynamic CRUD communications with CORS support.',
    completed: false,
    createdAt: new Date().toISOString(),
  }
];

function App() {
  const { isAuthenticated, token, isInitialized, login } = useAuth();
  
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [backendConnected, setBackendConnected] = useState<boolean | null>(null);
  
  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [formSubmitting, setFormSubmitting] = useState(false);

  // Sync token to API client and reload tasks when token changes
  useEffect(() => {
    setAuthToken(token);
    if (isInitialized) {
      loadTasks();
    }
  }, [token, isInitialized]);

  // Load tasks from server or local seed
  const loadTasks = async () => {
    setLoading(true);
    try {
      const data = await taskApi.getAllTasks();
      setTasks(data);
      setBackendConnected(true);
    } catch (error) {
      console.warn('Backend connection failed. Falling back to local state (Offline Mode).', error);
      setBackendConnected(false);
      if (tasks.length === 0) {
        setTasks(LOCAL_SEED_TASKS);
      }
    } finally {
      setLoading(false);
    }
  };

  // Handle task completion toggle
  const handleToggleTask = async (id: number) => {
    if (!isAuthenticated) return;
    
    if (backendConnected) {
      try {
        const updated = await taskApi.toggleTaskStatus(id);
        setTasks(prev => prev.map(t => t.id === id ? updated : t));
      } catch (error) {
        console.error('Failed to toggle task via API, falling back to local toggle', error);
        toggleLocal(id);
      }
    } else {
      toggleLocal(id);
    }
  };

  const toggleLocal = (id: number) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  // Handle task deletion
  const handleDeleteTask = async (id: number) => {
    if (!isAuthenticated) return;
    
    if (backendConnected) {
      try {
        await taskApi.deleteTask(id);
        setTasks(prev => prev.filter(t => t.id !== id));
      } catch (error) {
        console.error('Failed to delete task via API, falling back to local delete', error);
        deleteLocal(id);
      }
    } else {
      deleteLocal(id);
    }
  };

  const deleteLocal = (id: number) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  // Handle task creation
  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) return;
    if (!title.trim()) return;

    setFormSubmitting(true);
    const newTaskPayload = {
      title: title.trim(),
      description: description.trim(),
      completed: false,
    };

    if (backendConnected) {
      try {
        const created = await taskApi.createTask(newTaskPayload);
        setTasks(prev => [created, ...prev]);
        setTitle('');
        setDescription('');
      } catch (error) {
        console.error('Failed to create task via API, falling back to local creation', error);
        createLocal(newTaskPayload);
      }
    } else {
      createLocal(newTaskPayload);
    }
    setFormSubmitting(false);
  };

  const createLocal = (payload: Omit<Task, 'id' | 'createdAt'>) => {
    const localNewTask: Task = {
      ...payload,
      id: tasks.length > 0 ? Math.max(...tasks.map(t => t.id || 0)) + 1 : 1,
      createdAt: new Date().toISOString()
    };
    setTasks(prev => [localNewTask, ...prev]);
    setTitle('');
    setDescription('');
  };

  if (!isInitialized) {
    return (
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
        <div className="glass-card spinner-container" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <div className="spinner" />
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }} className="accent-gradient-text">Initializing Identity Clusters...</h2>
          <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.85rem' }}>Loading federated Keycloak OIDC protocols</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      {/* Premium Header Bar */}
      <Navbar backendConnected={backendConnected} />

      {/* Metrics Dashboard */}
      <Stats tasks={tasks} />

      {/* Main Content Layout */}
      <div className="dashboard-grid">
        {/* Left Side: Locked or Provisioned Form */}
        <div>
          {!isAuthenticated ? (
            <div className="glass-card" style={{ 
              padding: '2.5rem 2rem', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              justifyContent: 'center', 
              minHeight: '410px', 
              textAlign: 'center', 
              border: '1px solid hsla(var(--accent-primary), 0.25)', 
              position: 'relative', 
              overflow: 'hidden',
              boxShadow: '0 8px 32px hsla(0, 0%, 0%, 0.2)'
            }}>
              <div style={{ 
                position: 'absolute', 
                top: '-50px', 
                right: '-50px', 
                width: '180px', 
                height: '180px', 
                borderRadius: '50%', 
                background: 'radial-gradient(circle, hsla(var(--accent-primary), 0.15) 0%, transparent 70%)', 
                filter: 'blur(20px)' 
              }} />
              <div style={{ 
                background: 'hsla(var(--accent-primary), 0.08)', 
                padding: '1.25rem', 
                borderRadius: '50%', 
                marginBottom: '1.5rem', 
                color: 'hsl(var(--accent-primary))',
                border: '1px solid hsla(var(--accent-primary), 0.2)',
                boxShadow: '0 0 20px hsla(var(--accent-primary), 0.15)'
              }}>
                <Lock size={32} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '0.75rem', fontSize: '1.25rem', fontWeight: 700 }}>
                Provisioning Locked
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'hsl(var(--text-secondary))', marginBottom: '2rem', lineHeight: 1.6, maxWidth: '280px' }}>
                Clearance level insufficient. Please authenticate via the Keycloak identity server to provision and schedule new nodes.
              </p>
              <button 
                onClick={login} 
                className="btn btn-primary" 
                style={{ 
                  width: '100%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  gap: '0.5rem', 
                  boxShadow: '0 4px 20px hsla(var(--accent-primary), 0.3)',
                  fontWeight: 600
                }}
              >
                Sign In with Keycloak
              </button>
            </div>
          ) : (
            <div className="glass-card" style={{ padding: '2rem' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <PlusCircle size={22} style={{ color: 'hsl(var(--accent-primary))' }} />
                New Engine Node
              </h2>

              <form onSubmit={handleCreateTask}>
                <div className="form-group">
                  <label className="form-label" htmlFor="task-title">Node Title</label>
                  <input
                    id="task-title"
                    type="text"
                    placeholder="e.g. Sync Database Clusters"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="form-input"
                    required
                    maxLength={100}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="task-desc">Specifications</label>
                  <textarea
                    id="task-desc"
                    placeholder="Detailed description of task goals or specs..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="form-input form-textarea"
                    maxLength={500}
                  />
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  style={{ width: '100%', marginTop: '0.5rem' }}
                  disabled={formSubmitting}
                >
                  Initialize Node
                </button>
              </form>

              {/* Connected Database info */}
              <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid hsl(var(--border-muted))', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                {backendConnected ? (
                  <>
                    <Database size={16} style={{ color: 'hsl(var(--accent-success))', marginTop: '0.15rem', flexShrink: 0 }} />
                    <div>
                      <h4 style={{ fontSize: '0.85rem', fontWeight: 600 }}>Active Database Connection</h4>
                      <p style={{ fontSize: '0.75rem', color: 'hsl(var(--text-secondary))' }}>
                        Spring Boot H2 DB is currently writing state to system RAM in real-time.
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <HardDrive size={16} style={{ color: 'hsl(var(--accent-secondary))', marginTop: '0.15rem', flexShrink: 0 }} />
                    <div>
                      <h4 style={{ fontSize: '0.85rem', fontWeight: 600 }}>Local Virtual Storage</h4>
                      <p style={{ fontSize: '0.75rem', color: 'hsl(var(--text-secondary))' }}>
                        Backend server is not running yet. Interactive UI operations are running locally in React virtual state.
                      </p>
                      <button 
                        onClick={loadTasks} 
                        style={{ 
                          background: 'none', 
                          border: 'none', 
                          color: 'hsl(var(--accent-primary))', 
                          fontSize: '0.75rem', 
                          fontWeight: 600, 
                          cursor: 'pointer', 
                          padding: 0, 
                          marginTop: '0.5rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.25rem'
                        }}
                      >
                        <RefreshCw size={10} /> Re-probe Backend
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Interactive Tasks List */}
        <div>
          <div className="task-list-header">
            <h2 className="task-list-title" style={{ fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Execution Stack
              <span className="task-list-count">{tasks.length}</span>
            </h2>
            
            {!isAuthenticated && (
              <span style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'hsl(var(--accent-secondary))', fontWeight: 600 }}>
                <ShieldAlert size={12} /> Read-only Mode
              </span>
            )}
          </div>

          {loading ? (
            <div className="glass-card spinner-container">
              <div className="spinner" />
              <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.9rem' }}>Refreshing Nodes...</p>
            </div>
          ) : tasks.length === 0 ? (
            <div className="glass-card empty-state">
              <div className="empty-state-icon">🛰️</div>
              <h3 style={{ fontSize: '1.2rem', color: 'hsl(var(--text-primary))' }}>All systems nominal</h3>
              <p style={{ fontSize: '0.9rem', maxWidth: '320px', margin: '0 auto' }}>
                No active execution nodes found in the current environment stack. Initialize a new node on the left to start processing.
              </p>
            </div>
          ) : (
            <div className="task-container">
              {tasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggle={handleToggleTask}
                  onDelete={handleDeleteTask}
                  disabled={!isAuthenticated}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
