import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import SpotlightCard from './SpotlightCard';
import PixelTransition from './PixelTransition';

const COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#43e97b', '#fa709a', '#fee140', '#30cfd0'];

const VITAL_RANGES = {
  systolic_blood_pressure: { min: 90, max: 120, unit: 'mmHg' },
  diastolic_blood_pressure: { min: 60, max: 80, unit: 'mmHg' },
  heart_rate: { min: 60, max: 100, unit: 'bpm' },
  respiratory_rate: { min: 12, max: 20, unit: '/min' },
  oxygen_saturation: { min: 95, max: 100, unit: '%' },
  body_temperature: { min: 36.5, max: 37.5, unit: '°C' },
};

// Risk level configurations
const RISK_CONFIG = {
  'Low Risk': {
    gradient: 'from-green-600 to-green-400',
    border: 'border-green-500',
    shadow: 'shadow-[0_8px_30px_rgba(16,185,129,0.4)]',
    icon: '✓',
    textColor: 'text-green-400',
    bgGlow: 'bg-green-500/10'
  },
  'Medium Risk': {
    gradient: 'from-yellow-600 to-orange-400',
    border: 'border-yellow-500',
    shadow: 'shadow-[0_8px_30px_rgba(245,158,11,0.4)]',
    icon: '⚠',
    textColor: 'text-yellow-400',
    bgGlow: 'bg-yellow-500/10'
  },
  'High Risk': {
    gradient: 'from-red-600 to-red-400',
    border: 'border-red-500',
    shadow: 'shadow-[0_8px_30px_rgba(239,68,68,0.4)]',
    icon: '✗',
    textColor: 'text-red-400',
    bgGlow: 'bg-red-500/10'
  }
};

const RiskPredictionCard = ({ riskPrediction, status, dbId }) => {
  const riskLevel = riskPrediction?.level || 'Unknown';
  const riskScore = riskPrediction?.score ?? 'N/A';
  const config = RISK_CONFIG[riskLevel] || RISK_CONFIG['Medium Risk'];

  return (
    <div className={`relative bg-gradient-to-br ${config.gradient} p-8 rounded-2xl border-2 ${config.border} ${config.shadow} mb-6 overflow-hidden`}>
      <div className={`absolute inset-0 ${config.bgGlow} pointer-events-none`}></div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-full border-4 border-white/30">
            <span className="text-5xl">{config.icon}</span>
          </div>

          <div>
            <div className="text-white/80 text-sm font-medium uppercase tracking-wider mb-1">Risk Assessment</div>
            <div className="text-white text-4xl font-bold mb-2">{riskLevel}</div>
            <div className="text-white/90 text-lg">Risk Score: <span className="font-semibold">{riskScore}</span></div>
          </div>
        </div>

        <div className="flex flex-col gap-2 text-right">
          {status && (
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
              <span className="text-white/80 text-sm">Status:</span>
              <span className="text-white font-semibold capitalize">{status}</span>
            </div>
          )}
          {dbId && (
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
              <span className="text-white/80 text-sm">Record ID:</span>
              <span className="text-white font-semibold">#{dbId}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default function DynamicDashboard({ data }) {

  const isClinicalEntities = (key, value) => {
    return key.toLowerCase().includes('clinical') && typeof value === 'object' && value !== null;
  };

  const renderClinicalSummary = (entities) => {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(entities).map(([category, items]) => {
          if (!Array.isArray(items)) return null;

          const firstContent = (
            <div className="bg-[#2a2a2a] border border-[#444] rounded-lg p-6 transition-all duration-300 text-center w-full h-full flex flex-col justify-center items-center hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(102,126,234,0.4)]">
              <div className="text-white font-semibold text-lg mb-2">{formatLabel(category)}</div>
              <div className="text-white text-4xl font-bold">{items.length}</div>
            </div>
          );

          const secondContent = (
            <div className="bg-[#1a1a1a] w-full h-full p-4 overflow-y-auto flex flex-col">
              <div className="text-success-500 text-base font-semibold mb-3 text-center border-b-2 border-success-500 pb-2 shrink-0">{formatLabel(category)}</div>
              <div className="grid grid-cols-2 gap-1.5 overflow-y-auto flex-1">
                {items.map((item, idx) => (
                  <div key={idx} className="bg-[#2a2a2a] p-2 rounded text-success-500 text-sm border-l-3 border-success-500">
                    {item.name || item}
                  </div>
                ))}
              </div>
            </div>
          );

          return (
            <PixelTransition
              key={category}
              firstContent={firstContent}
              secondContent={secondContent}
              gridSize={8}
              pixelColor="#10b981"
              animationStepDuration={0.4}
              className="w-full h-87.5"
            />
          );
        })}
      </div>
    );
  };

  const isVitalSigns = (key, value) => {
    return key.toLowerCase().includes('vital') && typeof value === 'object' && value !== null;
  };

  const renderVitalsChart = (vitals) => {
    const chartData = Object.entries(vitals)
      .filter(([key, value]) => typeof value === 'number' && VITAL_RANGES[key])
      .map(([key, value]) => {
        const range = VITAL_RANGES[key];
        const normal = (range.min + range.max) / 2;
        const label = key.split('_').map(word => word.charAt(0).toUpperCase()).join('');
        const isHigher = value > normal;
        return {
          name: label,
          Current: value,
          Normal: normal,
          unit: range.unit,
          isHigher,
        };
      });

    if (chartData.length === 0) return null;

    return (
      <div className="mb-6 bg-[#0a0a0a] p-6 rounded-lg border border-[#2a2a2a]">
        <h3 className="m-0 mb-4 text-success-500 text-lg font-semibold text-center">Vital Signs Comparison</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="transparent" />
            <XAxis dataKey="name" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip
              contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #10b981' }}
              labelStyle={{ color: '#fff' }}
              cursor={false}
            />
            <Legend wrapperStyle={{ color: '#fff' }} />
            <Bar dataKey="Normal" fill="#667eea" radius={[8, 8, 0, 0]} />
            <Bar dataKey="Current" fill="#10b981" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  };
  const renderValue = (value, key) => {
    if (value === null || value === undefined) {
      return <span className="text-gray-400 italic">N/A</span>;
    }

    if (typeof value === 'boolean') {
      return <span className={`font-bold px-2 py-1 rounded ${value ? 'text-success-500 bg-green-100' : 'text-red-500 bg-red-100'}`}>{value ? '✓' : '✗'}</span>;
    }

    if (typeof value === 'number') {
      return <span className="font-semibold text-success-500">{value}</span>;
    }

    if (typeof value === 'string') {
      if (value.match(/^\d{4}-\d{2}-\d{2}/)) {
        return <span className="text-primary-600 font-mono">{new Date(value).toLocaleString()}</span>;
      }
      return <span className="text-success-500">{value}</span>;
    }

    if (Array.isArray(value)) {
      if (value.length === 0) return <span className="text-gray-400 italic">Empty</span>;

      if (typeof value[0] === 'object') {
        return null; // Skip rendering arrays of objects in clinical entities
      }

      return (
        <div className="flex flex-wrap gap-2 mt-2">
          {value.map((item, idx) => (
            <span key={idx} className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-2xl text-sm font-medium">{item}</span>
          ))}
        </div>
      );
    }

    if (typeof value === 'object') {
      return renderObject(value);
    }

    return String(value);
  };

  const renderObject = (obj) => {
    return (
      <div className="grid gap-3">
        {Object.entries(obj).map(([key, value]) => (
          <div key={key} className="grid grid-cols-1 md:grid-cols-[minmax(150px,1fr)_2fr] gap-4 p-2 border-b border-[#2a2a2a] last:border-b-0">
            <span className="font-semibold text-gray-400">{formatLabel(key)}:</span>
            <span className="text-success-500">{renderValue(value, key)}</span>
          </div>
        ))}
      </div>
    );
  };

  const formatLabel = (key) => {
    return key
      .replace(/_/g, ' ')
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  const isPatientOrVisitInfo = (key) => {
    return key.toLowerCase().includes('patient') || key.toLowerCase().includes('visit');
  };

  const renderSection = (key, value) => {
    const showClinicalSummary = isClinicalEntities(key, value);
    const showVitalsChart = isVitalSigns(key, value);

    return (
      <div className="bg-[#1a1a1a] rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.5)] overflow-hidden transition-all duration-200 border border-[#333] hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(16,185,129,0.3)] hover:border-success-500" key={key}>
        <div className="bg-linear-to-br from-[#2a2a2a] to-[#1a1a1a] text-white px-6 py-4 border-b-2 border-success-500 transition-all duration-300">
          <h2 className="m-0 text-xl font-semibold">{formatLabel(key)}</h2>
        </div>
        <div className="p-6 bg-[#0a0a0a]">
          {showVitalsChart && renderVitalsChart(value)}
          {showClinicalSummary ? renderClinicalSummary(value) : renderValue(value, key)}
        </div>
      </div>
    );
  };

  if (!data || typeof data !== 'object') {
    return <div className="bg-red-100 text-red-700 p-4 rounded-lg text-center">Invalid data format</div>;
  }

  // Check if this is EMR-specific data structure
  const isEMRData = data.hasOwnProperty('risk_prediction') && data.hasOwnProperty('emr_data');

  let displayData = data;
  let riskPrediction = null;
  let status = null;
  let dbId = null;

  if (isEMRData) {
    // Extract EMR-specific fields
    riskPrediction = data.risk_prediction;
    status = data.status;
    dbId = data.db_id;
    // Use emr_data for rendering sections
    displayData = data.emr_data;
  }

  const entries = Object.entries(displayData).filter(([key]) => !key.toLowerCase().includes('metadata'));
  const patientVisitEntries = entries.filter(([key]) => isPatientOrVisitInfo(key));
  const otherEntries = entries.filter(([key]) => !isPatientOrVisitInfo(key));

  return (
    <div className="grid gap-6 p-4">
      {/* Risk Prediction Card - only for EMR data */}
      {isEMRData && riskPrediction && (
        <RiskPredictionCard
          riskPrediction={riskPrediction}
          status={status}
          dbId={dbId}
        />
      )}

      {/* Patient and Visit Information */}
      {patientVisitEntries.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {patientVisitEntries.map(([key, value]) => renderSection(key, value))}
        </div>
      )}

      {/* Other sections (vital signs, clinical entities, etc.) */}
      {otherEntries.map(([key, value]) => renderSection(key, value))}
    </div>
  );
};
