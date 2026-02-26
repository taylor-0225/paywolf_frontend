"use client";
import ToastComponent from "@/components/Toast/Component";
import { createRoot, Root } from "react-dom/client";

export const toast: {
    remove: () => void;
    currentToast: Root | null;
    timeout: null | NodeJS.Timeout;
    notify: (message: string, options?: { duration?: number, type?: string } | null) => void;
} = {
    remove: () => {
        if (toast.currentToast) {
            toast.currentToast.unmount();
        }
        toast.currentToast = null;
        if (toast.timeout) {
            clearTimeout(toast.timeout)
            toast.timeout = null
        }
    },
    currentToast: null,
    timeout: null,
    notify: (message: string, options = null) => {

        let duration = 5
        let color = '#363636'
        if (options) {
            if (options.duration)
                duration = options.duration
            if (options.type === "info")
                color = '#363636'
            if (options.type === "success")
                color = 'green'
            if (options.type === "error")
                color = 'red'
            if (options.type === "warn")
                color = 'orange'
        }

        if (toast.currentToast) {
            toast.remove()
        }
        let transitionPercentage = 0.1 * (100 / duration)
        const container = document.getElementById('toast-container');
        toast.currentToast = createRoot(container!);
        toast.currentToast.render(<ToastComponent
            message={message}
            slideIn={true}
            color={color || null}
            transitionPercentage={transitionPercentage}
            duration={duration}/>);
        toast.timeout = setTimeout(toast.remove, duration * 1000)
    }
}

export const ToastContainer = () => {
    return (
        <div id="toast-container" className="toast-container">
            <style jsx>{`
              .toast-container {
                position: fixed;
                width: 100%;
                top: 20px;
                right: 0;
                z-index: 10000;
              }
            `}</style>
        </div>
    )
}