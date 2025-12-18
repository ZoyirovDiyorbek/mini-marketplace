import React from 'react';
import CartItem from './CartItem.jsx';

export default function CartList({ items, onInc, onDec, onRemove }) {
  if (!items.length) {
    return <div className="badge">Cart is empty</div>;
  }
  return (
    <div className="cart-items">
      {items.map(item => (
        <CartItem
          key={item.id}
          item={item}
          onInc={() => onInc(item.id)}
          onDec={() => onDec(item.id)}
          onRemove={() => onRemove(item.id)}
        />
      ))}
    </div>
  );
}
