import React, { useState, useEffect } from 'react';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [contacts, setContacts] = useState([]);
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  

  // Fetch all contacts on component mount
  useEffect(() => {
    fetchContacts();
    console.log('Fetching contacts');
  }, []);

  const fetchContacts = async () => {
    try {
      const res = await fetch('http://192.168.1.3:8000/api/contact/', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });
      const text = await res.text(); // Get raw response
      console.log('Response status:', res.status);
      console.log('Raw response:', text); // Log for debugging
      try {
        const data = JSON.parse(text); // Try parsing as JSON
        if (res.ok) {
          setContacts(data);
        } else {
          setMessage(`Server error: ${JSON.stringify(data)}`);
        };
      } catch (jsonError) {
        setMessage('Server returned invalid JSON (likely an HTML error page)');
      }
    } catch (err) {
      setMessage(`Network error: ${err.message}`);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email.includes('@')) newErrors.email = 'Valid email required';
    if (!formData.phone) newErrors.phone = 'Phone is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const url = editId
        ? `http://192.168.1.3:8000/api/contact/${editId}/`
        : 'http://192.168.1.3:8000/api/contact/';
      const method = editId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const text = await res.text();
      console.log('Response status:', res.status);
      console.log('Raw response:', text);
      try {
        const data = JSON.parse(text);
        if (res.ok) {
          setMessage(editId ? 'Contact updated successfully!' : 'Contact created successfully!');
          setFormData({ name: '', email: '', phone: '' });
          setEditId(null);
          fetchContacts();
        } else {
          setMessage(`Server error: ${JSON.stringify(data)}`);
        }
      } catch (jsonError) {
        setMessage('Server returned invalid JSON (likely an HTML error page)');
      }
    } catch (err) {
      setMessage(`Network error: ${err.message}`);
    }
  };

  const handleEdit = (contact) => {
    setFormData({
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
    });
    setEditId(contact.id);
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`http://192.168.1.3:8000/api/contact/${id}/`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      });
      const text = await res.text();
      console.log('Response status:', res.status);
      console.log('Raw response:', text);
      if (res.status === 204) {
        setMessage('Contact deleted successfully!');
        fetchContacts();
      } else {
        try {
          const data = JSON.parse(text);
          setMessage(`Server error: ${JSON.stringify(data)}`);
        } catch (jsonError) {
          setMessage('Server returned invalid JSON (likely an HTML error page)');
        }
      }
    } catch (err) {
      setMessage(`Network error: ${err.message}`);
    }
  };

  return (
    <div>
      <style>
        {`
          .container {
            max-width: 896px;
            margin: 0 auto;
            padding: 16px;
          }
          .heading {
            font-size: 24px;
            font-weight: bold;
            margin-bottom: 16px;
          }
          .error-message {
            color: #ef4444;
            margin-bottom: 16px;
          }
          .form {
            display: flex;
            flex-direction: column;
            gap: 16px;
            margin-bottom: 32px;
          }
          .form-group {
            display: flex;
            flex-direction: column;
          }
          .label {
            font-size: 14px;
            font-weight: 500;
            margin-bottom: 4px;
          }
          .input {
            padding: 8px;
            width: 100%;
            border: 1px solid #d1d5db;
            border-radius: 4px;
            font-size: 16px;
          }
          .error-text {
            color: #ef4444;
            font-size: 12px;
            margin-top: 4px;
          }
          .button {
            background-color: #3b82f6;
            color: white;
            padding: 8px 16px;
            border-radius: 4px;
            border: none;
            cursor: pointer;
            font-size: 16px;
          }
          .button:hover {
            background-color: #2563eb;
          }
          .cancel-button {
            background-color: #6b7280;
            margin-left: 8px;
          }
          .cancel-button:hover {
            background-color: #4b5563;
          }
          .table {
            width: 100%;
            border-collapse: collapse;
            border: 1px solid #d1d5db;
          }
          .table th, .table td {
            border: 1px solid #d1d5db;
            padding: 8px;
            text-align: left;
          }
          .table th {
            background-color: #e5e7eb;
            font-weight: bold;
          }
          .table tr:hover {
            background-color: #f3f4f6;
          }
          .edit-button {
            background-color: #eab308;
            color: white;
            padding: 4px 8px;
            border-radius: 4px;
            border: none;
            cursor: pointer;
            margin-right: 8px;
          }
          .edit-button:hover {
            background-color: #ca8a04;
          }
          .delete-button {
            background-color: #ef4444;
            color: white;
            padding: 4px 8px;
            border-radius: 4px;
            border: none;
            cursor: pointer;
          }
          .delete-button:hover {
            background-color: #dc2626;
          }
          .no-contacts {
            font-size: 16px;
            color: #374151;
          }
        `}
      </style>
      <div className="container">
        <h2 className="heading">{editId ? 'Edit Contact' : 'Add Contact'}</h2>
        {message && <p className="error-message">{message}</p>}

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label className="label">Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="input"
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label className="label">Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="input"
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label className="label">Phone:</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="input"
            />
            {errors.phone && <span className="error-text">{errors.phone}</span>}
          </div>

          <button type="submit" className="button">
            {editId ? 'Update' : 'Submit'}
          </button>
          {editId && (
            <button
              type="button"
              onClick={() => {
                setFormData({ name: '', email: '', phone: '' });
                setEditId(null);
              }}
              className="button cancel-button"
            >
              Cancel
            </button>
          )}
        </form>

        <h2 className="heading">Contact List</h2>
        {contacts.length > 0 ? (
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((contact) => (
                <tr key={contact.id}>
                  <td>{contact.name}</td>
                  <td>{contact.email}</td>
                  <td>{contact.phone}</td>
                  <td>
                    <button
                      onClick={() => handleEdit(contact)}
                      className="edit-button"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(contact.id)}
                      className="delete-button"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="no-contacts">No contacts available.</p>
        )}
      </div>
    </div>
  );
}

export default ContactForm;