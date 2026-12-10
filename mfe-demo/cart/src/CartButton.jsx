import { useState } from 'react';

// Talks to other MFEs only through a DOM event: no shared store, no import of the host.
export default function CartButton({ sku = 'FD-101' }) {
  const [count, setCount] = useState(0);
  const add = () => {
    setCount(c => c + 1);
    window.dispatchEvent(new CustomEvent('cart:add', { detail: { sku } }));
  };
  return <button onClick={add}>Add {sku} to cart ({count})</button>;
}
