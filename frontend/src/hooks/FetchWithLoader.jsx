import { useLoader } from "../contexts/LoaderContext";

export default function useFetchWithLoader() {
    const { showLoader, hideLoader } = useLoader();

    const useFetchWithLoader = async (url, options) => {
        showLoader();
        const minLoadingTime = 1500;
        const startTime = Date.now();
        try {
            const res = await fetch(url, options);
            const elapsed = Date.now() - startTime;
            if (elapsed < minLoadingTime) {
                await new Promise(resolve => setTimeout(resolve, minLoadingTime - elapsed));
            }
            if (!res.ok) {
                throw new Error(`HTTP error! status: ${res.status}`);
            }
            return res;
        } finally {
            hideLoader();
        }
    };

    return useFetchWithLoader;
}
