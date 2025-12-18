import React, { useEffect, useMemo, useState } from 'react';
import CartList from './components/CartList.jsx';

const LS_KEY = 'mini-marketplace-cart';

function loadFromLS() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveToLS(items) {
  localStorage.setItem(LS_KEY, JSON.stringify(items));
}

function calcSummary(items) {
  const count = items.reduce((sum, i) => sum + i.qty, 0);
  const total = items.reduce((sum, i) => sum + i.qty * Number(i.price || 0), 0);
  return { count, total };
}

export default function CartApp() {
  const [items, setItems] = useState(() => loadFromLS());
  useEffect(() => {
    saveToLS(items);
  }, [items]);

  useEffect(() => {
    function onAdd(e) {
      const p = e.detail;
      setItems(prev => {
        const idx = prev.findIndex(x => x.id === p.id);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
          return next;
        }
        return [...prev, { id: p.id, title: p.title, price: p.price, image: p.image, qty: 1 }];
      });
    }
    window.addEventListener('add-to-cart', onAdd);
    return () => window.removeEventListener('add-to-cart', onAdd);
  }, []);

  const summary = useMemo(() => calcSummary(items), [items]);

  function inc(id) {
    setItems(prev => prev.map(i => i.id === id ? { ...i, qty: i.qty + 1 } : i));
  }
  function dec(id) {
    setItems(prev => prev.flatMap(i => {
      if (i.id !== id) return [i];
      const nextQty = i.qty - 1;
      return nextQty > 0 ? [{ ...i, qty: nextQty }] : [];
    }));
  }
  function remove(id) {
    setItems(prev => prev.filter(i => i.id !== id));
  }
  function clear() {
    setItems([]);
  }

  return (
    <div>
      <div className="cart-summary">
        <div className="badge">Items: {summary.count}</div>
        <div className="badge">Total: ${summary.total.toFixed(2)}</div>
        <button className="btn btn-danger" onClick={clear}>Clear cart</button>
      </div>
      <CartList
        items={items}
        onInc={inc}
        onDec={dec}
        onRemove={remove}
      />
    </div>
  );
}
