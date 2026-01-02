import { CheckCircle } from "lucide-react";

export default function Toast({ message, show }) {
  if (!show) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-black text-white px-5 py-3 rounded-xl shadow-lg animate-fade-in">
      <CheckCircle className="w-5 h-5 text-green-400" />
      <span className="text-sm font-medium">{message}</span>
    </div>
  );
}
