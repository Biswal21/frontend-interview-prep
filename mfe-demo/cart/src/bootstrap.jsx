import { createRoot } from 'react-dom/client';
import CartButton from './CartButton';

// The remote also runs on its own (localhost:3001), so its team can develop it alone.
createRoot(document.getElementById('root')).render(<><h3>Cart MFE (standalone)</h3><CartButton /></>);
