import { CheckIcon, CloseIcon } from "./Icons";

export interface ToastData {
  id: number;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface ToastProps {
  toast: ToastData | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  return (
    <div className="toast-region" role="status" aria-live="polite">
      {toast ? (
        <div className="toast" key={toast.id}>
          <span className="toast-check" aria-hidden="true">
            <CheckIcon className="h-4 w-4" />
          </span>
          <p className="toast-message">{toast.message}</p>
          {toast.actionLabel && toast.onAction ? (
            <button type="button" className="toast-action" onClick={toast.onAction}>
              {toast.actionLabel}
            </button>
          ) : null}
          <button
            type="button"
            className="toast-close"
            onClick={onDismiss}
            aria-label="Cerrar notificación"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
