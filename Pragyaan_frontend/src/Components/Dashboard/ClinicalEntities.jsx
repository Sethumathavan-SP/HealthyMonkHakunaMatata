import React from 'react';

export default function ClinicalEntitiesComponent({ data }) {
  const [activeTab, setActiveTab] = React.useState('symptoms');

  const tabs = [
    { id: 'symptoms', label: `Symptoms (${data.symptoms.length})` },
    { id: 'conditions', label: `Conditions (${data.conditions.length})` },
  ];

  const displayEntities = activeTab === 'symptoms' ? data.symptoms : data.conditions;

  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.95) return 'very-high';
    if (confidence >= 0.85) return 'high';
    if (confidence >= 0.7) return 'medium';
    return 'low';
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.5)] transition-all duration-300 border border-[#333] hover:shadow-[0_8px_35px_rgba(102,126,234,0.3)] hover:-translate-y-1 hover:border-primary-500">
      <h2 className="mt-0 mb-6 text-[#2c3e50]">Clinical Entities</h2>

      <div className="flex gap-4 mb-8 border-b-2 border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`px-6 py-3 border-none bg-transparent cursor-pointer text-sm font-semibold transition-all duration-300 border-b-3 -mb-0.5 ${
              activeTab === tab.id ? 'text-primary-500 border-b-primary-500' : 'text-gray-500 border-b-transparent hover:text-primary-500'
            }`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-4 mb-8 max-h-150 overflow-y-auto pr-2 scrollbar-custom">
        {displayEntities.length > 0 ? (
          displayEntities.map((entity, index) => (
            <div key={index} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg border-l-4 border-primary-500 transition-all duration-300 hover:bg-[#f0f2f7] hover:translate-x-1">
              <div className="flex-1">
                <h4 className="m-0 mb-2 text-[#2c3e50] text-base capitalize">{entity.name}</h4>
                <div className="flex gap-2">
                  <span className="inline-block px-3 py-1 bg-indigo-50 text-primary-500 rounded-2xl text-xs font-semibold">{entity.source}</span>
                </div>
              </div>
              <div className="flex items-center gap-4 min-w-37.5">
                <div className={`flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden`}>
                  <div
                    className={`h-full transition-all duration-300 ${
                      getConfidenceColor(entity.confidence) === 'very-high' ? 'bg-linear-to-r from-green-500 to-green-600' :
                      getConfidenceColor(entity.confidence) === 'high' ? 'bg-linear-to-r from-blue-500 to-blue-600' :
                      getConfidenceColor(entity.confidence) === 'medium' ? 'bg-linear-to-r from-orange-500 to-orange-600' :
                      'bg-linear-to-r from-red-500 to-red-600'
                    }`}
                    style={{ width: `${entity.confidence * 100}%` }}
                  ></div>
                </div>
                <span className="font-semibold text-[#2c3e50] min-w-12.5 text-right text-sm">{(entity.confidence * 100).toFixed(1)}%</span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center p-8 text-gray-400 italic">No {activeTab} found</div>
        )}
      </div>

      {data.diagnosis && data.diagnosis.length > 0 && (
        <div className="mt-8 pt-8 border-t-2 border-gray-200">
          <h3 className="mt-0 text-[#2c3e50] mb-4">Diagnoses</h3>
          <div className="flex flex-wrap gap-3">
            {data.diagnosis.map((diagnosis, index) => (
              <div key={index} className="px-4 py-2 bg-primary-600 text-white rounded-2xl text-sm">
                {diagnosis}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
