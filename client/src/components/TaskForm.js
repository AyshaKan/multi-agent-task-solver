import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Sparkles } from 'lucide-react';

const TaskForm = ({ onSubmit }) => {
  const [request, setRequest] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const exampleRequests = [
    "Summarize the last 3 quarters' financial trends and create a chart",
    "Research our competitors and create a market analysis report",
    "Analyze customer feedback data and provide actionable insights",
    "Create a comprehensive business plan for entering the European market",
    "Generate a quarterly performance dashboard with key metrics"
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!request.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await onSubmit(request.trim());
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleExampleClick = (example) => {
    setRequest(example);
  };

  return (
    <div 
      className="max-w-5xl mx-auto relative"
      style={{
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(20px)',
        borderRadius: '24px',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        boxShadow: '0 24px 48px -12px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.1)',
        padding: '2rem'
      }}
    >
      <div className="text-center mb-8">
        <motion.h2 
          className="mb-4 flex items-center justify-center gap-3"
          style={{
            fontSize: '2.5rem', 
            fontWeight: '700',
            color: '#ffffff',
            textShadow: '2px 2px 4px rgba(0,0,0,0.4)'
          }}
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <Sparkles size={36} style={{color: '#fbbf24', filter: 'drop-shadow(1px 1px 2px rgba(0,0,0,0.3))'}} />
          </motion.div>
          Submit Your Business Request
        </motion.h2>
        <p 
          className="leading-relaxed"
          style={{
            fontSize: '1.1rem',
            color: 'rgba(255, 255, 255, 0.9)',
            textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
          }}
        >
          Describe your business task in plain language. Our multi-agent system will break it down and execute it using specialized AI agents.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <textarea
          value={request}
          onChange={(e) => setRequest(e.target.value)}
          placeholder="Example: Summarize the last 3 quarters' financial trends and create a chart showing revenue growth..."
          disabled={isSubmitting}
          className="w-full resize-y transition-all duration-300 focus:outline-none"
          style={{
            minHeight: '120px',
            padding: '1rem',
            borderRadius: '16px',
            fontSize: '1rem',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            border: '2px solid rgba(255, 255, 255, 0.3)',
            color: '#1f2937',
            boxShadow: '0 6px 24px rgba(0, 0, 0, 0.1)',
            backdropFilter: 'blur(10px)'
          }}
        />

        <motion.button
          type="submit"
          disabled={!request.trim() || isSubmitting}
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.97 }}
          className="cursor-pointer flex items-center justify-center gap-3 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '16px',
            padding: '1rem 2rem',
            fontSize: '1.1rem',
            fontWeight: '600',
            color: 'white',
            border: 'none',
            boxShadow: '0 12px 24px rgba(102, 126, 234, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.1)',
            textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
          }}
        >
          {isSubmitting ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                <Send size={20} />
              </motion.div>
              Processing...
            </>
          ) : (
            <>
              <Send size={20} />
              Start Multi-Agent Processing
            </>
          )}
        </motion.button>
      </form>

        <div className="mt-8">
          <h4 
            className="mb-4 text-lg font-semibold uppercase tracking-wider"
            style={{
              color: 'rgba(255, 255, 255, 0.9)',
              textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
            }}
          >
            Example Requests
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {exampleRequests.map((example, index) => (
              <motion.button
                key={index}
                onClick={() => handleExampleClick(example)}
                disabled={isSubmitting}
                whileHover={{ scale: 1.01, y: -1 }}
                whileTap={{ scale: 0.99 }}
                className="text-left cursor-pointer transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '12px',
                  padding: '1rem',
                  color: 'rgba(255, 255, 255, 0.9)',
                  fontSize: '0.9rem',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)'
                }}
              >
                {example}
              </motion.button>
            ))}
          </div>
        </div>
    </div>
  );
};

export default TaskForm;
