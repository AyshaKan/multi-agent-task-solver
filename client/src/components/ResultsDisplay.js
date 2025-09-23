import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, CheckSquare, TrendingUp, Eye, EyeOff } from 'lucide-react';

const ResultsDisplay = ({ results }) => {
  const [expandedResults, setExpandedResults] = useState({});

  const toggleResult = (agentId) => {
    setExpandedResults(prev => ({
      ...prev,
      [agentId]: !prev[agentId]
    }));
  };

  const renderResultContent = (result) => {
    switch (result.type) {
      case 'data-analysis':
        return (
          <div>
            <p className="mb-4">{result.content.summary}</p>
            {result.content.keyMetrics && (
              <div className="grid grid-cols-2 gap-4 my-4">
                {Object.entries(result.content.keyMetrics).map(([key, value]) => (
                  <div key={key} className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center">
                    <div className="text-gray-600 text-sm mb-1">{key}</div>
                    <div className="text-gray-800 text-xl font-semibold">{value}</div>
                  </div>
                ))}
              </div>
            )}
            {result.content.insights && (
              <ul className="list-none p-0 my-4">
                {result.content.insights.map((insight, index) => (
                  <li key={index} className="py-2 pl-6 relative">
                    <span className="absolute left-0">💡</span>
                    {insight}
                  </li>
                ))}
              </ul>
            )}
          </div>
        );

      case 'visualization':
        return (
          <div>
            <p className="mb-4">{result.content.description}</p>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-dashed border-success-500 rounded-xl p-8 text-center text-green-800 my-4">
              <TrendingUp size={48} className="mb-4 mx-auto" />
              <div className="font-semibold mb-2">
                {result.content.chartType?.toUpperCase()} CHART
              </div>
              <div className="text-sm">
                Data points: {result.content.data?.length || 0}
              </div>
            </div>
          </div>
        );

      case 'report':
        return (
          <div>
            <p className="mb-4 font-semibold">
              Executive Summary: {result.content.executiveSummary}
            </p>
            {result.content.sections?.map((section, index) => (
              <div key={index} className="mb-4">
                <h5 className="text-gray-700 font-semibold mb-2">
                  {section.title}
                </h5>
                <p>{section.content}</p>
              </div>
            ))}
          </div>
        );

      case 'research':
        return (
          <div>
            <div className="mb-4">
              <h5 className="text-gray-700 font-semibold mb-2">
                Sources:
              </h5>
              <ul className="pl-6 text-gray-600">
                {result.content.sources?.map((source, index) => (
                  <li key={index}>{source}</li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="text-gray-700 font-semibold mb-2">
                Key Findings:
              </h5>
              <ul className="list-none p-0 my-4">
                {result.content.findings?.map((finding, index) => (
                  <li key={index} className="py-2 pl-6 relative">
                    <span className="absolute left-0">💡</span>
                    {finding}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );

      case 'summary':
        return (
          <div>
            <p className="mb-4">{result.content.overview}</p>
            <div className="mb-4">
              <h5 className="text-gray-700 font-semibold mb-2">
                Key Points:
              </h5>
              <ul className="list-none p-0 my-4">
                {result.content.keyPoints?.map((point, index) => (
                  <li key={index} className="py-2 pl-6 relative">
                    <span className="absolute left-0">💡</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="text-gray-700 font-semibold mb-2">
                Recommendations:
              </h5>
              <ul className="list-none p-0 my-4">
                {result.content.recommendations?.map((rec, index) => (
                  <li key={index} className="py-2 pl-6 relative">
                    <span className="absolute left-0">💡</span>
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );

      default:
        return <p>{result.content?.message || 'Result completed successfully.'}</p>;
    }
  };

  return (
    <div className="mt-8 pt-8 border-t-2 border-gray-300">
      <h3 className="text-gray-800 mb-8 text-3xl font-bold flex items-center gap-4">
        <CheckSquare size={32} className="text-green-500" />
        Task Results
      </h3>

      {results.summary && (
        <motion.div
          className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-cyan-500 rounded-3xl p-10 mb-10 shadow-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h4 className="text-cyan-800 text-2xl font-bold mb-6 flex items-center gap-3">
            <FileText size={24} className="text-cyan-600" />
            {results.summary.title}
          </h4>
          <div className="text-cyan-700 leading-relaxed">
            <p>{results.summary.overview}</p>
            {results.summary.keyFindings && (
              <ul className="list-none p-0 my-4">
                {results.summary.keyFindings.map((finding, index) => (
                  <li key={index} className="py-2 pl-6 relative">
                    <span className="absolute left-0 text-success-500 font-bold">✓</span>
                    {finding}
                  </li>
                ))}
              </ul>
            )}
            {results.summary.nextSteps && (
              <div className="mt-6 pt-6 border-t border-cyan-200">
                <h5 className="text-cyan-800 font-semibold mb-3">Next Steps:</h5>
                <ol className="text-cyan-700 pl-6">
                  {results.summary.nextSteps.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
        {Object.entries(results.results || {}).map(([agentId, result], index) => {
          const agent = results.agents?.find(a => a.id === agentId);
          const isExpanded = expandedResults[agentId];

          return (
            <motion.div
              key={agentId}
              className="bg-white border-2 border-gray-200 rounded-3xl p-8 shadow-xl transition-all duration-300 hover:border-primary-500 hover:shadow-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <div className="flex items-center gap-6 mb-6">
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg"
                  style={{ backgroundColor: agent?.color || '#6B7280' }}
                >
                  {agent?.icon}
                </div>
                <h4 className="text-gray-800 text-xl font-bold flex-1">{result.title}</h4>
                <button 
                  onClick={() => toggleResult(agentId)}
                  className="bg-gray-100 border-none text-gray-600 cursor-pointer p-3 rounded-xl transition-all duration-300 hover:bg-gray-200 hover:text-gray-800 hover:shadow-lg"
                >
                  {isExpanded ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    className="text-gray-700 leading-relaxed"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {renderResultContent(result)}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default ResultsDisplay;
