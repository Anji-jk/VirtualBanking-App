import { Backdrop } from "@mui/material";
import styles from "./LoadingScreen.module.css";

const LoadingScreen = ({ open }) => {
    return (
        <Backdrop
            open={open}
            sx={{
                zIndex: (theme) => theme.zIndex.drawer + 100,
                backgroundColor: "rgba(255,255,255,0.75)",
                backdropFilter: "blur(3px)",
            }}
        >
            <div className={styles.loader}>
                <div className={styles.loaderSmall}></div>
                <div className={styles.loaderLarge}></div>
            </div>
        </Backdrop>
    );
};

export default LoadingScreen;