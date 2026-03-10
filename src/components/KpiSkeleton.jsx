export default function KpiSkeleton() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm animate-pulse">
      <div className="flex justify-between items-start mb-4">
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        <div className="w-9 h-9 bg-gray-200 rounded-lg"></div>
      </div>
      
      <div className="h-8 bg-gray-200 rounded w-3/4 mb-4 mt-2"></div>
      
      <div className="mt-6 h-6 bg-gray-200 rounded-full w-1/3"></div>
    </div>
  );
}