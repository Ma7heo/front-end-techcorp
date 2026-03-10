import clsx from 'clsx';

export default function StatusBadge({ status }) {
  const styles = {
    active: "bg-emerald-100 text-emerald-700",
    expiring: "bg-orange-100 text-orange-700",
    unused: "bg-rose-100 text-rose-700"
  };

  const currentStyle = styles[status?.toLowerCase()] || "bg-gray-100 text-gray-700";

  return (
    <span className={clsx("px-3 py-1 rounded-full text-xs font-medium capitalize", currentStyle)}>
      {status}
    </span>
  );
}