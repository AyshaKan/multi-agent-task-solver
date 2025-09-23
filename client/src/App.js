import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Send, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import TaskForm from './components/TaskForm';
import AgentProgress from './components/AgentProgress';
import ResultsDisplay from './components/ResultsDisplay';
import { useSocket } from './hooks/useSocket';

const getStatusColors = (status) => {
  switch (status) {
    case 'completed': return 'bg-success-500';
    case 'error': return 'bg-error-500';
    case 'processing': return 'bg-primary-500';
    default: return 'bg-gray-500';
  }
};

function App() {
  const [currentTask, setCurrentTask] = useState(null);
  const [taskStatus, setTaskStatus] = useState('idle');
  const [agents, setAgents] = useState([]);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  
  const socket = useSocket();

  useEffect(() => {
    if (!socket) return;

    const handleTaskStarted = (data) => {
      setTaskStatus('executing');
      setAgents(data.agents.map(agent => ({
        ...agent,
        status: 'initializing',
        progress: 0,
        message: `${agent.name} is initializing...`
      })));
    };

    const handleAgentUpdate = (data) => {
      setAgents(prev => prev.map(agent => 
        agent.id === data.agentId 
          ? { ...agent, status: data.status, progress: data.progress, message: data.message }
          : agent
      ));
    };

    const handleAgentResult = (data) => {
      setAgents(prev => prev.map(agent => 
        agent.id === data.agentId 
          ? { ...agent, status: 'completed', progress: 100, result: data.result }
          : agent
      ));
    };

    const handleTaskCompleted = (data) => {
      setTaskStatus('completed');
      setResults(data);
      setAgents([]);
    };

    const handleTaskFailed = (data) => {
      setTaskStatus('error');
      setError(data.error);
    };

    socket.on('task-started', handleTaskStarted);
    socket.on('agent-update', handleAgentUpdate);
    socket.on('agent-result', handleAgentResult);
    socket.on('task-completed', handleTaskCompleted);
    socket.on('task-failed', handleTaskFailed);

    return () => {
      socket.off('task-started', handleTaskStarted);
      socket.off('agent-update', handleAgentUpdate);
      socket.off('agent-result', handleAgentResult);
      socket.off('task-completed', handleTaskCompleted);
      socket.off('task-failed', handleTaskFailed);
    };
  }, [socket]);

  const handleTaskSubmit = async (request) => {
    try {
      setError(null);
      setTaskStatus('planning');
      setCurrentTask({ request });
      setAgents([]);
      setResults(null);

      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ request }),
      });

      if (!response.ok) {
        throw new Error('Failed to create task');
      }

      const data = await response.json();
      setAgents(data.agents);
      
      socket.emit('start-task', { taskId: data.taskId });
    } catch (err) {
      setError(err.message);
      setTaskStatus('error');
    }
  };

  const handleReset = () => {
    setCurrentTask(null);
    setTaskStatus('idle');
    setAgents([]);
    setResults(null);
    setError(null);
  };

  const getStatusIcon = () => {
    switch (taskStatus) {
      case 'completed': return <CheckCircle size={24} />;
      case 'error': return <AlertCircle size={24} />;
      case 'processing':
      case 'planning':
      case 'executing': return <Loader size={24} className="animate-spin" />;
      default: return <Brain size={24} />;
    }
  };

  const getStatusTitle = () => {
    switch (taskStatus) {
      case 'planning': return 'Planning Task';
      case 'executing': return 'Executing Task';
      case 'completed': return 'Task Completed';
      case 'error': return 'Task Failed';
      default: return 'Ready to Process';
    }
  };

  const getStatusMessage = () => {
    switch (taskStatus) {
      case 'planning': return 'Analyzing your request and determining which agents to use...';
      case 'executing': return 'Agents are working on your task. This may take a few moments.';
      case 'completed': return 'All agents have completed their work successfully!';
      case 'error': return error || 'An error occurred while processing your task.';
      default: return 'Enter a business request to get started with our multi-agent system.';
    }
  };

  return (
    <div 
      className="min-h-screen p-8 flex flex-col items-center relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
        minHeight: '100vh'
      }}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-300/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-300/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      <motion.header
        className="text-center mb-12 text-white relative z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.h1
          className="mb-4 flex items-center justify-center gap-3"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            fontSize: '3rem', 
            fontWeight: '800', 
            textShadow: '2px 2px 4px rgba(0,0,0,0.4)',
            color: '#ffffff'
          }}
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Brain size={48} style={{color: '#fbbf24', filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.3))'}} />
          </motion.div>
          Multi-Agent Task Solver
        </motion.h1>
        <motion.p
          className="max-w-3xl leading-relaxed font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            fontSize: '1.2rem', 
            textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
            color: 'rgba(255, 255, 255, 0.95)'
          }}
        >
          Break down complex business tasks using specialized AI agents that work together to deliver comprehensive results.
        </motion.p>
      </motion.header>

      <motion.main
        className="w-full max-w-5xl flex flex-col gap-6 relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <AnimatePresence mode="wait">
          {taskStatus === 'idle' && (
            <motion.div
              key="form"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <TaskForm onSubmit={handleTaskSubmit} />
            </motion.div>
          )}

          {(taskStatus === 'planning' || taskStatus === 'executing' || taskStatus === 'completed' || taskStatus === 'error') && (
            <motion.div
              key="progress"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-white/95 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-white/30 hover:shadow-3xl transition-all duration-300">
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg ${getStatusColors(taskStatus)}`}>
                    {getStatusIcon()}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">{getStatusTitle()}</h3>
                    <p className="text-gray-600 text-base leading-relaxed">{getStatusMessage()}</p>
                  </div>
                </div>

                {currentTask && (
                  <div className="mb-6">
                    <h4 className="text-gray-700 mb-2 font-medium">Request:</h4>
                    <p className="text-gray-600 italic">"{currentTask.request}"</p>
                  </div>
                )}

                {agents.length > 0 && (
                  <AgentProgress agents={agents} />
                )}

                {results && (
                  <ResultsDisplay results={results} />
                )}

                {(taskStatus === 'completed' || taskStatus === 'error') && (
                  <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    onClick={handleReset}
                    className="mt-8 px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white border-none rounded-xl text-base font-semibold cursor-pointer flex items-center gap-2 mx-auto transition-colors duration-200 hover:shadow-lg"
                  >
                    <Send size={20} />
                    Start New Task
                  </motion.button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.main>
    </div>
  );
}

export default App;
