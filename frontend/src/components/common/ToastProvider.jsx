import { Toaster } from "react-hot-toast";

const ToastProvider = () => {
    return (
        <Toaster
            position="top-center"
            reverseOrder={false}
            gutter={12}
            toastOptions={{
                duration: 3000,
                style: {
                    borderRadius: "10px",
                    background: "#1E293B",
                    color: "#FFFFFF",
                    fontSize: "14px",
                    fontWeight: 500,
                },
                success: {
                    iconTheme: {
                        primary: "#22C55E",
                        secondary: "#FFFFFF",
                    },
                },
                error: {
                    iconTheme: {
                        primary: "#EF4444",
                        secondary: "#FFFFFF",
                    },
                },
            }}
        />
    );
};

export default ToastProvider;