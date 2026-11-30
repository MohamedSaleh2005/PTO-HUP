
import { FiCheck, FiX, FiAlertTriangle, FiInfo } from "react-icons/fi";

type AlertType = "success" | "error" | "warning" | "info";

interface AlertModalProps {
  type: AlertType;
  title: string;
  message: string;
}

const alertConfig = {
  success: { icon: FiCheck, color: "#16A34A", background: "#DCFCE7", buttonText: "Continue" },
  error: { icon: FiX, color: "#DC2626", background: "#FEE2E2", buttonText: "Try Again" },
  warning: { icon: FiAlertTriangle, color: "#D97706", background: "#FEF3C7", buttonText: "Okay" },
  info: { icon: FiInfo, color: "#3EA0FC", background: "#EAF4FF", buttonText: "Okay" },
};

export default function AlertModal({ type, title, message }: AlertModalProps) {
  const config = alertConfig[type];
  const Icon = config.icon;

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center bg-slate-900/20 p-4">

      <div className="w-full max-w-sm rounded-2xl border border-(--color-border) bg-(--color-surface) p-6 shadow-xl">

        {/* Close Button */}
        <div className="flex justify-end">
          <button className="rounded-lg p-2 text-(--text-muted) transition hover:bg-(--color-input-background) hover:text-red-500">
            <FiX size={19} />
          </button>
        </div>

        {/* Icon */}
        <div className="flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full" style={{ backgroundColor: config.background }}>
            <Icon size={32} style={{ color: config.color }} />
          </div>
        </div>

        {/* Content */}
        <div className="mt-5 text-center">
          <h2 className="text-xl font-bold text-(--text-primary)">{title}</h2>
          <p className="mt-2 text-sm leading-6 text-(--text-secondary)">{message}</p>
        </div>

        {/* Action */}
        <button className="aurora-btn w-full mt-2">
          {config.buttonText}
        </button>

      </div>
    </div>
  );
}
