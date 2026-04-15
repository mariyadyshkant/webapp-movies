import { useLoader } from "../contexts/LoaderContext";
import { useState, useEffect } from "react";
import 'ldrs/bouncy';
// import 'ldrs/react/Bouncy.css';
import '../styles/Loader.css';

// Bouncy.register();

export default function Loader() {
    const { loading } = useLoader();
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (loading) {
            setVisible(true);
        } else {
            const timeout = setTimeout(() => setVisible(false), 300); // Delay to allow fade out
            return () => clearTimeout(timeout);
        }
    }, [loading]);
    console.log('Loader component rendered, loading:', loading);
    if (!loading) return null;

    return (
        <div className={`loader-overlay ${loading ? 'show' : ''}`} style={{ display: visible ? 'flex' : 'none' }}>
            <l-bouncy size="50" speed="1.5" color="black"></l-bouncy>
        </div>
    );
}