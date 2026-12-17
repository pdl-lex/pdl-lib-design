// Breakpoint-Hook: unter ~640px wechselt die Oberfläche in die gestapelte
// Mobil-Ansicht (Design-Handoff, Abschnitt „Mobil-Ansicht“).
import { useEffect, useState } from 'react';
const QUERY = '(max-width: 640px)';
export function useIsMobile() {
    const [mobile, setMobile] = useState(() => window.matchMedia(QUERY).matches);
    useEffect(() => {
        const mql = window.matchMedia(QUERY);
        const onChange = (e) => setMobile(e.matches);
        mql.addEventListener('change', onChange);
        return () => mql.removeEventListener('change', onChange);
    }, []);
    return mobile;
}
