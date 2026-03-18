import React, { useState } from 'react';
import { createOrder, updateOrder } from '../../services/api';

const PRODUCTS = [
  { name: 'Fiber Internet 300 Mbps', price: 50 },
  { name: '5G Unlimited Mobile Plan', price: 40 },
  { name: 'Fiber Internet 1 Gbps', price: 80 },
  { name: 'Business Internet 500 Mbps', price: 120 },
  { name: 'VoIP Corporate Package', price: 150 },
];

const CREATORS = [
  'Mr. Michael Harris',
  'Mr. Ryan Cooper',
  'Ms. Olivia Carter',
  'Mr. Lucas Martin'
];

const COUNTRIES = ['United States', 'Canada', 'Australia', 'Singapore', 'Hong Kong'];

const OrderModal = ({ order, onClose }) => {
  const isEdit = !!order;
  
  const [formData, setFormData] = useState(order || {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    streetAddress: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'United States',
    product: PRODUCTS[0].name,
    quantity: 1,
    unitPrice: PRODUCTS[0].price,
    status: 'Pending',
    createdBy: CREATORS[0]
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    let updates = { [name]: value };

    // Auto update price when product changes
    if (name === 'product') {
      const prod = PRODUCTS.find(p => p.name === value);
      if (prod) updates.unitPrice = prod.price;
    }

    setFormData(prev => ({ ...prev, ...updates }));
  };

  const validate = () => {
    const required = [
      'firstName', 'lastName', 'email', 'phone', 
      'streetAddress', 'city', 'state', 'postalCode'
    ];
    for (let field of required) {
      if (!formData[field] || formData[field].toString().trim() === '') {
        return false;
      }
    }
    return formData.quantity >= 1;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      setError('Please fill the field');
      return;
    }
    setError('');
    
    try {
      setLoading(true);
      if (isEdit) {
        await updateOrder(order._id, formData);
      } else {
        await createOrder(formData);
      }
      onClose(true); // true = didChange
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  const totalAmount = formData.quantity * formData.unitPrice;

  return (
    <div className="modal-overlay">
      <div className="modal-content max-w-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">{isEdit ? 'Edit Order' : 'Create Order'}</h2>
          <button onClick={() => onClose(false)} className="text-slate-400 hover:text-white">✕</button>
        </div>

        {error && <div className="mb-4 text-red-400 bg-red-900/20 p-3 rounded-lg border border-red-500/30 text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <h3 className="col-span-2 text-lg font-semibold text-blue-400 border-b border-slate-700 pb-2">Customer Information</h3>
            
            <div>
              <label className="form-label">First Name *</label>
              <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="form-input" />
            </div>
            <div>
              <label className="form-label">Last Name *</label>
              <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="form-input" />
            </div>
            <div>
              <label className="form-label">Email ID *</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} className="form-input" />
            </div>
            <div>
              <label className="form-label">Phone Number *</label>
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="form-input" />
            </div>
            <div className="col-span-2">
              <label className="form-label">Street Address *</label>
              <input type="text" name="streetAddress" value={formData.streetAddress} onChange={handleChange} className="form-input" />
            </div>
            <div>
              <label className="form-label">City *</label>
              <input type="text" name="city" value={formData.city} onChange={handleChange} className="form-input" />
            </div>
            <div>
              <label className="form-label">State / Province *</label>
              <input type="text" name="state" value={formData.state} onChange={handleChange} className="form-input" />
            </div>
            <div>
              <label className="form-label">Postal Code *</label>
              <input type="text" name="postalCode" value={formData.postalCode} onChange={handleChange} className="form-input" />
            </div>
            <div>
              <label className="form-label">Country *</label>
              <select name="country" value={formData.country} onChange={handleChange} className="form-input">
                {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <h3 className="col-span-2 text-lg font-semibold text-blue-400 border-b border-slate-700 pb-2 mt-2">Order Information</h3>
            
            <div className="col-span-2">
              <label className="form-label">Choose Product *</label>
              <select name="product" value={formData.product} onChange={handleChange} className="form-input">
                {PRODUCTS.map(p => <option key={p.name} value={p.name}>{p.name}</option>)}
              </select>
            </div>
            
            <div>
              <label className="form-label">Quantity *</label>
              <input type="number" min="1" name="quantity" value={formData.quantity} onChange={handleChange} className="form-input" />
            </div>
            <div>
              <label className="form-label">Unit Price * ($)</label>
              <input type="number" readOnly value={formData.unitPrice} className="form-input bg-slate-700 opacity-70" />
            </div>
            
            <div className="col-span-2">
              <label className="form-label text-blue-300">Total Amount</label>
              <div className="text-2xl font-mono text-white">${totalAmount.toFixed(2)}</div>
            </div>

            <div>
              <label className="form-label">Status</label>
              <select name="status" value={formData.status} onChange={handleChange} className="form-input">
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div>
              <label className="form-label">Created By</label>
              <select name="createdBy" value={formData.createdBy} onChange={handleChange} className="form-input">
                {CREATORS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-700 mt-6">
            <button type="button" onClick={() => onClose(false)} className="btn-secondary items-center">Cancel</button>
            <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2">
              {loading ? <span className="spinner w-4 h-4"></span> : null}
              {isEdit ? 'Save Changes' : 'Create Order'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OrderModal;
