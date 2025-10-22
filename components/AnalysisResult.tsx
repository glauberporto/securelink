
import React from 'react';
import type { AnalysisResult } from '../types';
import { Verdict } from '../types';

interface AnalysisResultProps {
  result: AnalysisResult;
}

const ShieldCheckIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const AlertTriangleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
  </svg>
);

const ShieldExclamationIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016zM12 9v4m0 4h.01" />
  </svg>
);


const verdictConfig = {
  [Verdict.SAFE]: {
    text: 'This link appears to be safe.',
    bgColor: 'bg-green-900/50',
    borderColor: 'border-green-500',
    textColor: 'text-green-400',
    icon: <ShieldCheckIcon className="h-16 w-16 text-green-400" />,
  },
  [Verdict.MALICIOUS]: {
    text: 'This link is potentially malicious!',
    bgColor: 'bg-red-900/50',
    borderColor: 'border-red-500',
    textColor: 'text-red-400',
    icon: <ShieldExclamationIcon className="h-16 w-16 text-red-400" />,
  },
  [Verdict.SUSPICIOUS]: {
    text: 'This link is suspicious. Proceed with caution.',
    bgColor: 'bg-yellow-900/50',
    borderColor: 'border-yellow-500',
    textColor: 'text-yellow-400',
    icon: <AlertTriangleIcon className="h-16 w-16 text-yellow-400" />,
  },
};


export const AnalysisResultDisplay: React.FC<AnalysisResultProps> = ({ result }) => {
  const config = verdictConfig[result.verdict];

  return (
    <div className={`w-full max-w-2xl mt-8 p-6 border-2 ${config.borderColor} ${config.bgColor} rounded-2xl shadow-xl`}>
      <div className="flex flex-col md:flex-row items-center gap-6">
        <div>{config.icon}</div>
        <div className="flex-1 text-center md:text-left">
          <h2 className={`text-3xl font-bold ${config.textColor}`}>{result.verdict}</h2>
          <p className="text-xl text-gray-300 mt-1">{config.text}</p>
        </div>
      </div>
      
      <div className="mt-6 border-t border-gray-700 pt-6">
        <h3 className="text-lg font-semibold text-gray-200 mb-2">AI Explanation:</h3>
        <p className="text-gray-400">{result.explanation}</p>
      </div>

      {result.threats && result.threats.length > 0 && (
        <div className="mt-6 border-t border-gray-700 pt-6">
          <h3 className="text-lg font-semibold text-gray-200 mb-3">Potential Threats Found:</h3>
          <ul className="space-y-2">
            {result.threats.map((threat, index) => (
              <li key={index} className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span className="text-gray-300 capitalize">{threat}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
