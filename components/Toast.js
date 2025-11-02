// Simple notification component
export default function Toast({ message, show, onClose }) {
  if (!show) return null;

  return (
    <div className="fixed top-20 right-4 bg-green-500 text-white px-4 py-2 rounded shadow">
      <div className="inline">{message}</div>
      <div onClick={onClose} className="ml-2 cursor-pointer inline">×</div>
    </div>
  );
}