import { formatDateTime } from '../utils';

export const DocumentMetadataComponent = ({ data }) => {
  return (
    <div className="bg-linear-to-br from-primary-500 to-primary-600 text-white p-8 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.5)] transition-all duration-300 border border-[#333] hover:shadow-[0_8px_35px_rgba(102,126,234,0.3)] hover:-translate-y-1 hover:border-primary-500">
      <h2 className="mt-0 mb-6 text-2xl">Document Information</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white/10 p-4 rounded-lg backdrop-blur-md">
          <label className="block text-xs uppercase opacity-80 mb-2 tracking-wide">Document ID</label>
          <p className="m-0 text-base wrap-break-word">{data.document_id}</p>
        </div>
        <div className="bg-white/10 p-4 rounded-lg backdrop-blur-md">
          <label className="block text-xs uppercase opacity-80 mb-2 tracking-wide">Source</label>
          <p className="m-0 text-base wrap-break-word">{data.source}</p>
        </div>
        <div className="bg-white/10 p-4 rounded-lg backdrop-blur-md">
          <label className="block text-xs uppercase opacity-80 mb-2 tracking-wide">Document Type</label>
          <p className="m-0 text-base wrap-break-word">{data.document_type}</p>
        </div>
        <div className="bg-white/10 p-4 rounded-lg backdrop-blur-md">
          <label className="block text-xs uppercase opacity-80 mb-2 tracking-wide">Extraction Method</label>
          <p className="m-0 text-base wrap-break-word">{data.extraction_method}</p>
        </div>
        <div className="bg-white/10 p-4 rounded-lg backdrop-blur-md col-span-1 md:col-span-2">
          <label className="block text-xs uppercase opacity-80 mb-2 tracking-wide">Extraction Timestamp</label>
          <p className="m-0 text-base wrap-break-word">{formatDateTime(data.extraction_timestamp)}</p>
        </div>
      </div>
    </div>
  );
};
