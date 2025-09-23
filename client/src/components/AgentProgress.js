import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, Loader } from 'lucide-react';
const getStatusBorderColor = (status) => {
  switch (status) {
    case 'completed': return 'border-success-500';
    case 'working': return 'border-primary-500';
    case 'initializing': return 'border-warning-500';
    default: return 'border-gray-200';
  }
};

const getStatusTextColor = (status) => {
  switch (status) {
    case 'completed': return 'text-success-500';
    case 'working': return 'text-primary-500';
    case 'initializing': return 'text-warning-500';
    default: return 'text-gray-500';
  }
};

const getStatusIcon = (status) => {
  switch (status) {
    case 'completed': return <CheckCircle size={20} />;
    case 'working':
    case 'initializing': return <Loader size={20} className="animate-spin" />;
    default: return <Clock size={20} />;
  }
};

const getStatusText = (status) => {
  switch (status) {
    case 'completed': return 'Completed';
    case 'working': return 'Working';
    case 'initializing': return 'Initializing';
    default: return 'Pending';
  }
};

const AgentProgress = ({ agents }) => {
  return (
    <div className="mt-6">
      <h3 className="text-gray-800 mb-6 text-xl font-semibold">Agent Progress</h3>
      <div className="flex flex-col gap-4">
        {agents.map((agent, index) => (
          <motion.div
            key={agent.id}
            className={`bg-white border-2 ${getStatusBorderColor(agent.status)} rounded-xl p-6 transition-all duration-300 shadow-lg hover:shadow-xl`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl shadow-lg"
                style={{ backgroundColor: agent.color || '#6B7280' }}
              >
                {agent.icon}
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-gray-800 mb-1">{agent.name}</h4>
                <p className="text-gray-600 text-sm">{agent.description}</p>
              </div>
              <div className={`flex items-center gap-2 font-medium text-sm ${getStatusTextColor(agent.status)}`}>
                {getStatusIcon(agent.status)}
                {getStatusText(agent.status)}
              </div>
            </div>

            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mb-3 shadow-inner">
              <motion.div
                className="h-full rounded-full shadow-lg"
                style={{ 
                  background: `linear-gradient(90deg, ${agent.color || '#3B82F6'} 0%, ${agent.color || '#3B82F6'}80 100%)`
                }}
                initial={{ width: 0 }}
                animate={{ width: `${agent.progress || 0}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>

            <div className="flex justify-between items-center text-sm text-gray-700 font-medium">
              <span>{agent.message || 'Waiting to start...'}</span>
              <span className="font-semibold">{agent.progress || 0}%</span>
            </div>

            {agent.status === 'completed' && agent.result && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.3 }}
                className="mt-3 p-3 bg-green-50 rounded-md"
              >
                <p className="text-green-700 text-xs">
                  ✅ {agent.result.title} completed successfully
                </p>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AgentProgress;
