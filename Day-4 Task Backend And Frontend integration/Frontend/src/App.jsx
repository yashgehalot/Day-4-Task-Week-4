import { useState, useEffect } from 'react';
import './App.css'; 

function App() {
  const [expenses, setExpenses] = useState([]);
  const [formData, setFormData] = useState({ title: '', amount: '' });
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/expenses');
      const data = await response.json();
      setExpenses(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.amount) {
      setMessage({ type: 'error', text: 'Please fill in all fields!' });
      return;
    }
    try {
      const response = await fetch('http://localhost:3000/api/expenses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        const newData = await response.json();
        setExpenses([...expenses, newData]);
        setFormData({ title: '', amount: '' });
        showTemporaryMessage('success', 'Expense added successfully!');
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Server error.' });
    }
  };

  // DELETE FUNCTION (Task 2)
  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://localhost:3000/api/expenses/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        // Task 3: Update UI immediately
        setExpenses(expenses.filter((item) => item._id !== id));
        showTemporaryMessage('success', 'Expense deleted successfully!');
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to delete.' });
    }
  };

  // UPDATE FUNCTION (Task 1)
  const handleUpdate = async (id) => {
    const newTitle = prompt("Enter new title:");
    if (!newTitle) return;
    try {
      const response = await fetch(`http://localhost:3000/api/expenses/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newTitle }),
      });
      if (response.ok) {
        // Task 3: Update UI immediately
        setExpenses(expenses.map((item) => (item._id === id ? { ...item, title: newTitle } : item)));
        showTemporaryMessage('success', 'Expense updated successfully!');
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to update.' });
    }
  };

  const showTemporaryMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Expense Tracker</h1>
      {message.text && (
        <div style={{ padding: '10px', marginBottom: '20px', backgroundColor: message.type === 'error' ? '#ffebee' : '#e8f5e9', color: message.type === 'error' ? 'red' : 'green', border: '1px solid' }}>
          {message.text}
        </div>
      )}
      <form onSubmit={handleSubmit} style={{ marginBottom: '30px' }}>
        <input name="title" placeholder="Title" value={formData.title} onChange={handleChange} style={{ padding: '10px', marginRight: '5px' }} />
        <input name="amount" placeholder="Amount" type="number" value={formData.amount} onChange={handleChange} style={{ padding: '10px', marginRight: '5px' }} />
        <button type="submit" style={{ padding: '10px', backgroundColor: 'blue', color: 'white' }}>Add</button>
      </form>
      <h2>My Expenses</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {expenses.map((item) => (
          <li key={item._id} style={{ borderBottom: '1px solid #ccc', padding: '10px 0', display: 'flex', justifyContent: 'space-between', maxWidth: '500px' }}>
            <span>{item.title} - ₹{item.amount}</span>
            <div>
              <button onClick={() => handleUpdate(item._id)} style={{ marginRight: '5px', backgroundColor: '#ffa500', color: 'white', border: 'none', padding: '5px', cursor: 'pointer' }}>Edit</button>
              <button onClick={() => handleDelete(item._id)} style={{ backgroundColor: '#ff4d4d', color: 'white', border: 'none', padding: '5px', cursor: 'pointer' }}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App;