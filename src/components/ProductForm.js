import React, { useState, useEffect } from 'react';

function ProductForm({ product, onSave, onCancel }) {
  const [form, setForm] = useState({ Name: '', Description: '', Price: '', Stock: '' });

  useEffect(() => {
    if (product) {
      setForm({
        Name: product.Name || '',
        Description: product.Description || '',
        Price: product.Price || '',
        Stock: product.Stock || '',
      });
    }
  }, [product]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      Name: form.Name,
      Description: form.Description,
      Price: parseFloat(form.Price) || 0,
      Stock: parseInt(form.Stock, 10) || 0,
    });
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h3>{product ? 'Edit Product' : 'Add Product'}</h3>
      <label>Name</label>
      <input name="Name" value={form.Name} onChange={handleChange} required style={styles.input} />
      <label>Description</label>
      <input name="Description" value={form.Description} onChange={handleChange} style={styles.input} />
      <label>Price</label>
      <input name="Price" type="number" step="0.01" value={form.Price} onChange={handleChange} style={styles.input} />
      <label>Stock</label>
      <input name="Stock" type="number" value={form.Stock} onChange={handleChange} style={styles.input} />
      <div style={styles.buttons}>
        <button type="submit" style={styles.saveBtn}>Save</button>
        <button type="button" onClick={onCancel} style={styles.cancelBtn}>Cancel</button>
      </div>
    </form>
  );
}

const styles = {
  form: { display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '400px', padding: '16px', border: '1px solid #ddd', borderRadius: '8px', marginBottom: '16px' },
  input: { padding: '8px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '14px' },
  buttons: { display: 'flex', gap: '8px', marginTop: '8px' },
  saveBtn: { padding: '8px 16px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  cancelBtn: { padding: '8px 16px', backgroundColor: '#f44336', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
};

export default ProductForm;
