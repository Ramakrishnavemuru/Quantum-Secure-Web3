import React, { useState } from 'react';
const TransactionForm = () => {
  const [receiver, setReceiver] = useState('');
  const [amount, setAmount] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Transaction:', receiver, amount);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Receiver" onChange={(e) => setReceiver(e.target.value)} />
      <input type="number" placeholder="Amount" onChange={(e) => setAmount(e.target.value)} />
      <button type="submit">Send</button>
    </form>
  );
};
export default TransactionForm;