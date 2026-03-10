import clsx from 'clsx';

export default function StatusBadge({ status }) {
  const styles = {
    active: "bg-gradient-to-r from-emerald-400 to-emerald-500 text-white shadow-sm",
    expiring: "bg-gradient-to-r from-orange-400 to-orange-500 text-white shadow-sm",
    unused: "bg-gradient-to-r from-rose-400 to-rose-500 text-white shadow-sm"
  };

  const currentStyle = styles[status?.toLowerCase()] || "bg-gray-100 text-gray-700";

  return (
    <span className={clsx("px-3 py-1 rounded-full text-xs font-medium capitalize", currentStyle)}>
      {status}
    </span>
  );
}