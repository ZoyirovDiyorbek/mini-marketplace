import React from 'react';

export default function CartItem({ item, onInc, onDec, onRemove }) {
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.title} />
      <div>
        <div className="cart-item-title">{item.title}</div>
        <div className="badge">Price: ${Number(item.price).toFixed(2)}</div>
      </div>
      <div className="cart-item-controls">
        <button className="btn" onClick={onDec}>−</button>
        <div className="badge">Qty: {item.qty}</div>
        <button className="btn" onClick={onInc}>+</button>
        <button className="btn btn-danger" onClick={onRemove}>Remove</button>
      </div>
    </div>
  );
}
