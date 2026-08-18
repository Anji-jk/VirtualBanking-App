import toast from "react-hot-toast";

const Toast = {
    success(message) {
        toast.success(message);
    },

    error(message) {
        toast.error(message);
    },

    info(message) {
        toast(message);
    },

    loading(message = "Please wait...") {
        return toast.loading(message);
    },

    dismiss(id) {
        toast.dismiss(id);
    },

    promise(promise, messages) {
        return toast.promise(promise, {
            loading: messages.loading,
            success: messages.success,
            error: messages.error,
        });
    },
};

export default Toast;