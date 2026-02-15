import React from 'react';

export const PatientInfoComponent = ({ patientInfo, visitInfo }) => {
  return (
    <div className="bg-white p-8 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.5)] transition-all duration-300 border border-[#333] hover:shadow-[0_8px_35px_rgba(102,126,234,0.3)] hover:-translate-y-1 hover:border-primary-500">
      <h2 className="mt-0 mb-6 text-[#2c3e50]">Patient Information</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-linear-to-br from-gray-50 to-gray-200 rounded-xl border-l-4 border-primary-500">
          <label className="block text-xs uppercase text-gray-600 mb-2 tracking-wide font-semibold">Sex</label>
          <p className="m-0 text-lg text-[#2c3e50] flex items-center gap-2">
            {patientInfo.sex ? (
              <>
                <span className="w-8 h-8 rounded-full bg-primary-500 text-white flex items-center justify-center font-bold">{patientInfo.sex}</span>
                <span className="text-gray-600 text-base">
                  {patientInfo.sex === 'M' ? 'Male' : patientInfo.sex === 'F' ? 'Female' : 'Other'}
                </span>
              </>
            ) : (
              <span className="text-gray-400 italic">Not available</span>
            )}
          </p>
        </div>
        <div className="p-6 bg-linear-to-br from-gray-50 to-gray-200 rounded-xl border-l-4 border-primary-500">
          <label className="block text-xs uppercase text-gray-600 mb-2 tracking-wide font-semibold">Age</label>
          <p className="m-0 text-lg text-[#2c3e50]">
            {patientInfo.age !== null && patientInfo.age !== undefined ? (
              `${patientInfo.age} years`
            ) : (
              <span className="text-gray-400 italic">Not available</span>
            )}
          </p>
        </div>
        <div className="p-6 bg-linear-to-br from-gray-50 to-gray-200 rounded-xl border-l-4 border-primary-500">
          <label className="block text-xs uppercase text-gray-600 mb-2 tracking-wide font-semibold">Arrival Mode</label>
          <p className="m-0 text-lg text-[#2c3e50]">
            {visitInfo.arrival_mode ? visitInfo.arrival_mode : <span className="text-gray-400 italic">Not available</span>}
          </p>
        </div>
        <div className="p-6 bg-linear-to-br from-gray-50 to-gray-200 rounded-xl border-l-4 border-primary-500">
          <label className="block text-xs uppercase text-gray-600 mb-2 tracking-wide font-semibold">Previous ER Visits</label>
          <p className="m-0 text-lg text-[#2c3e50]">
            {visitInfo.previous_er_visits !== null && visitInfo.previous_er_visits !== undefined ? (
              visitInfo.previous_er_visits
            ) : (
              <span className="text-gray-400 italic">Not available</span>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};
