import React, { useState, useEffect } from 'react';

function UserForm({ user, onSave, onCancel }) {
  const [form, setForm] = useState({ name: '', company_name: '', email_id: '' });

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || '',
        company_name: user.company_name || '',
        email_id: user.email_id || '',
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h3>{user ? 'Edit User' : 'Add User'}</h3>
      <label>Name</label>
      <input name="name" value={form.name} onChange={handleChange} required style={styles.input} />
      <label>Company Name</label>
      <input name="company_name" value={form.company_name} onChange={handleChange} style={styles.input} />
      <label>Email</label>
      <input name="email_id" type="email" value={form.email_id} onChange={handleChange} style={styles.input} />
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

export default UserForm;
