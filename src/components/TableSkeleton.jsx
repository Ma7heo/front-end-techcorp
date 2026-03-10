export default function TableSkeleton() {
  const skeletonRows = Array.from({ length: 5 });

  return (
    <div className="bg-white rounded-xl border border-gray-200 mt-8 overflow-hidden shadow-sm animate-pulse">
      <div className="px-6 py-5 border-b border-gray-200">
        <div className="h-6 bg-gray-200 rounded w-48"></div>
      </div>

      <div className="overflow-x-auto min-h-[400px]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50/50">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <th key={i} className="px-6 py-4">
                  <div className="h-4 bg-gray-200 rounded w-20"></div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {skeletonRows.map((_, index) => (
              <tr key={index}>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-gray-200 shrink-0"></div>
                    <div className="h-4 bg-gray-200 rounded w-32"></div>
                  </div>
                </td>
                <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-24"></div></td>
                <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-16"></div></td>
                <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-20"></div></td>
                <td className="px-6 py-4"><div className="h-6 bg-gray-200 rounded-full w-16"></div></td>
                <td className="px-6 py-4 text-right"><div className="h-4 bg-gray-200 rounded w-4 ml-auto"></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}