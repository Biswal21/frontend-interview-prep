import { Component, Suspense, lazy, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

// 'cart/CartButton' = remote alias + exposed path; fetched at run time, not bundled.
const CartButton = lazy(() => import('cart/CartButton'));

// If the cart deploy is broken or down, only this box fails, not the whole page.
class RemoteBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <p>Cart is unavailable right now.</p> : this.props.children; }
}

function App() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    const onAdd = e => setItems(list => [...list, e.detail.sku]);
    window.addEventListener('cart:add', onAdd);
    return () => window.removeEventListener('cart:add', onAdd);
  }, []);
  return (
    <>
      <h2>Shell (host)</h2>
      <p>Items the shell heard about: {items.join(', ') || 'none'}</p>
      <RemoteBoundary>
        <Suspense fallback={<p>Loading cart…</p>}>
          <CartButton sku="FD-101" />
        </Suspense>
      </RemoteBoundary>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
