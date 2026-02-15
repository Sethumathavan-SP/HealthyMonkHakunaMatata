import React from 'react';

export const VitalSignsComponent = ({ data }) => {
  const vitalSignsDisplay = [
    {
      label: 'Systolic BP',
      value: data.systolic_blood_pressure,
      unit: 'mmHg',
      normalMin: 90,
      normalMax: 120,
    },
    {
      label: 'Diastolic BP',
      value: data.diastolic_blood_pressure,
      unit: 'mmHg',
      normalMin: 60,
      normalMax: 80,
    },
    {
      label: 'Heart Rate',
      value: data.heart_rate,
      unit: 'bpm',
      normalMin: 60,
      normalMax: 100,
    },
    {
      label: 'Respiratory Rate',
      value: data.respiratory_rate,
      unit: 'breaths/min',
      normalMin: 12,
      normalMax: 20,
    },
    {
      label: 'Oxygen Saturation',
      value: data.oxygen_saturation,
      unit: '%',
      normalMin: 95,
      normalMax: 100,
    },
    {
      label: 'Body Temperature',
      value: data.body_temperature,
      unit: '°C',
      normalMin: 36.5,
      normalMax: 37.5,
    },
  ];

  const getStatusClass = (vital) => {
    if (vital.value === null || vital.value === undefined) return 'unknown';
    if (vital.normalMin !== undefined && vital.normalMax !== undefined) {
      if (vital.value < vital.normalMin || vital.value > vital.normalMax) {
        return 'abnormal';
      }
    }
    return 'normal';
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.5)] transition-all duration-300 border border-[#333] hover:shadow-[0_8px_35px_rgba(102,126,234,0.3)] hover:-translate-y-1 hover:border-primary-500">
      <h2 className="mt-0 mb-6 text-[#2c3e50]">Vital Signs</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vitalSignsDisplay.map((vital, index) => (
          <div 
            key={index} 
            className={`p-6 rounded-xl border-2 transition-all duration-300 relative ${
              getStatusClass(vital) === 'normal' ? 'bg-linear-to-br from-green-100 to-blue-100 border-green-500' :
              getStatusClass(vital) === 'abnormal' ? 'bg-linear-to-br from-pink-100 to-yellow-100 border-red-500' :
              'bg-linear-to-br from-gray-50 to-gray-200 border-gray-400'
            }`}
          >
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs uppercase text-gray-600 font-semibold tracking-wide">{vital.label}</label>
              <span 
                className={`w-2.5 h-2.5 rounded-full inline-block ${
                  getStatusClass(vital) === 'normal' ? 'bg-green-500 shadow-[0_0_10px_rgba(46,204,113,0.5)]' :
                  getStatusClass(vital) === 'abnormal' ? 'bg-red-500 shadow-[0_0_10px_rgba(231,76,60,0.5)]' :
                  'bg-gray-400'
                }`}
              ></span>
            </div>
            <p className="m-0 text-3xl font-bold text-[#2c3e50] flex items-baseline gap-1">
              {vital.value !== null && vital.value !== undefined ? (
                <>
                  <span className="text-4xl">{vital.value}</span>
                  <span className="text-sm opacity-80 font-normal">{vital.unit}</span>
                </>
              ) : (
                <span className="text-gray-400 italic text-base">N/A</span>
              )}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
