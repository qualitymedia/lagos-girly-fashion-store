/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Product, Order, Inquiry, Page } from '../types';
import { 
  Sparkles, 
  ChevronRight, 
  Trash2, 
  ShieldCheck, 
  LogOut, 
  Plus, 
  Package, 
  ShoppingBag, 
  MessageSquare, 
  TrendingUp, 
  CheckCircle, 
  Clock, 
  RefreshCw, 
  Edit3,
  X,
  PlusCircle,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdminViewProps {
  setCurrentPage: (page: Page) => void;
  allProducts: Product[];
  setAllProducts: React.Dispatch<React.SetStateAction<Product[]>>;
}

export default function AdminView({
  setCurrentPage,
  allProducts,
  setAllProducts
}: AdminViewProps) {
  // Authentication State
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('lg_admin_token'));
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Core Data Lists
  const [orders, setOrders] = useState<Order[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [operationMsg, setOperationMsg] = useState('');

  // Active Management Tab
  const [activeTab, setActiveTab] = useState<'stats' | 'orders' | 'products' | 'inquiries'>('stats');

  // Form State for Adding / Editing Products
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showProductModal, setShowProductModal] = useState(false);
  
  // Product Form Field States
  const [formName, setFormName] = useState('');
  const [formPrice, setFormPrice] = useState(0);
  const [formOldPrice, setFormOldPrice] = useState<number | undefined>(undefined);
  const [formMaterial, setFormMaterial] = useState('');
  const [formCategory, setFormCategory] = useState('');
  const [formCollection, setFormCollection] = useState<'women' | 'kids' | 'totes' | 'girlbands' | 'accessories'>('women');
  const [formDescription, setFormDescription] = useState('');
  const [formDetailsInput, setFormDetailsInput] = useState('');
  const [formSizesInput, setFormSizesInput] = useState('XS, S, M, L, XL');
  const [formColorsInput, setFormColorsInput] = useState('Onyx Gold, Champagne Cream');
  const [formImagesInput, setFormImagesInput] = useState('https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600');
  const [formTagsInput, setFormTagsInput] = useState('HOT');

  // Load backend content if authenticated
  useEffect(() => {
    if (token) {
      fetchAdminData();
    }
  }, [token]);

  const fetchAdminData = async () => {
    setIsLoadingData(true);
    setOperationMsg('');
    try {
      // 1. Fetch Orders
      const orderRes = await fetch('/api/orders');
      const orderData = await orderRes.json();
      if (orderData.success) {
        setOrders(orderData.orders);
      }

      // 2. Fetch Inquiries
      const inquiryRes = await fetch('/api/inquiries');
      const inquiryData = await inquiryRes.json();
      if (inquiryData.success) {
        setInquiries(inquiryData.inquiries);
      }

      // 3. Sync Products Catalog
      const prodRes = await fetch('/api/products');
      const prodData = await prodRes.json();
      if (prodData.success) {
        setAllProducts(prodData.products);
      }
    } catch (err) {
      console.error('Error loading admin metadata:', err);
    } finally {
      setIsLoadingData(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (data.success) {
        localStorage.setItem('lg_admin_token', data.token);
        setToken(data.token);
        setUsername('');
        setPassword('');
      } else {
        setAuthError(data.message || 'Access denied.');
      }
    } catch (err) {
      setAuthError('Connection error mapping security lines.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('lg_admin_token');
    setToken(null);
  };

  // Update Order Courier Dispatch Status
  const handleUpdateOrderStatus = async (orderId: string, status: 'PENDING' | 'DISPATCHED' | 'DELIVERED') => {
    try {
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (data.success) {
        setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
        showTemporaryMessage(`Order ${orderId} dispatch updated to: ${status}`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Toggle Inquiry Callback Checked
  const handleToggleInquiryReply = async (inquiryId: string) => {
    try {
      const res = await fetch(`/api/inquiries/${inquiryId}/reply`, {
        method: 'PUT'
      });
      const data = await res.json();
      if (data.success) {
        setInquiries((prev) => 
          prev.map((i) => (i.id === inquiryId ? { ...i, replied: !i.replied } : i))
        );
        showTemporaryMessage('Toggle inquiry response state updated');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Product Delete Handler
  const handleDeleteProduct = async (prodId: string) => {
    if (!window.confirm('Aunty, are you sure you want to delete this fashion item from showroom? This cannot be undone.')) {
      return;
    }
    try {
      const res = await fetch(`/api/products/${prodId}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (data.success) {
        setAllProducts((prev) => prev.filter((p) => p.id !== prodId));
        showTemporaryMessage('Luxury catalog item removed successfully.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Helper notice notification bar
  const showTemporaryMessage = (msg: string) => {
    setOperationMsg(msg);
    setTimeout(() => setOperationMsg(''), 5000);
  };

  // Product CRUD Submission
  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const productPayload = {
      name: formName,
      price: Number(formPrice),
      oldPrice: formOldPrice ? Number(formOldPrice) : undefined,
      material: formMaterial,
      category: formCategory,
      collection: formCollection,
      description: formDescription,
      details: formDetailsInput.split('\n').filter(d => d.trim()),
      sizes: formSizesInput.split(',').map(s => s.trim()).filter(s => s),
      colors: formColorsInput.split(',').map(c => c.trim()).filter(c => c),
      images: formImagesInput.split('\n').filter(i => i.trim()),
      tags: formTagsInput.split(',').map(t => t.trim().toUpperCase()).filter(t => t) as any
    };

    try {
      if (editingProduct) {
        // Update product mode
        const res = await fetch(`/api/products/${editingProduct.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(productPayload)
        });
        const data = await res.json();
        if (data.success) {
          setAllProducts((prev) => prev.map(p => p.id === editingProduct.id ? data.product : p));
          showTemporaryMessage('Product updated in local luxury archives.');
        }
      } else {
        // Add new product mode
        const res = await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(productPayload)
        });
        const data = await res.json();
        if (data.success) {
          setAllProducts((prev) => [data.product, ...prev]);
          showTemporaryMessage('New couture look introduced safely!');
        }
      }
      setShowProductModal(false);
      resetProductForm();
    } catch (err) {
      console.error('Error posting product model data:', err);
    }
  };

  const openEditModal = (p: Product) => {
    setEditingProduct(p);
    setFormName(p.name);
    setFormPrice(p.price);
    setFormOldPrice(p.oldPrice);
    setFormMaterial(p.material);
    setFormCategory(p.category);
    setFormCollection(p.collection);
    setFormDescription(p.description);
    setFormDetailsInput(p.details.join('\n'));
    setFormSizesInput(p.sizes.join(', '));
    setFormColorsInput(p.colors.join(', '));
    setFormImagesInput(p.images.join('\n'));
    setFormTagsInput(p.tags.join(', '));
    setShowProductModal(true);
  };

  const openAddModal = () => {
    setEditingProduct(null);
    resetProductForm();
    setShowProductModal(true);
  };

  const resetProductForm = () => {
    setFormName('');
    setFormPrice(25000);
    setFormOldPrice(undefined);
    setFormMaterial('Liquid Satin Weave');
    setFormCategory('Boubous & Coordinates');
    setFormCollection('women');
    setFormDescription('Effortlessly structured coordinate featuring premium draping and flawless finish guidelines.');
    setFormDetailsInput('Handcrafted in Lekki, Lagos\nPremium grade textile weaves\nInvisible luxury back zippers');
    setFormSizesInput('Free Size (S-XXL)');
    setFormColorsInput('Emerald Green, Gilded Gold');
    setFormImagesInput('https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600');
    setFormTagsInput('HOT');
  };

  // Analytical Calculations
  const calculations = React.useMemo(() => {
    const totalRev = orders.reduce((acc, current) => acc + current.total, 0);
    const pendingOrders = orders.filter((o) => o.status === 'PENDING').length;
    const dispatchedOrders = orders.filter((o) => o.status === 'DISPATCHED').length;
    const unrepliedInqs = inquiries.filter((inq) => !inq.replied).length;
    return { totalRev, pendingOrders, dispatchedOrders, unrepliedInqs };
  }, [orders, inquiries]);

  // Login View Wrapper
  if (!token) {
    return (
      <div className="pb-24 max-w-md mx-auto px-6 pt-16 select-none font-sans text-left">
        <div className="bg-white rounded-3xl border border-cream p-8 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-neutral-950 text-[#C5A880] rounded-full mx-auto flex items-center justify-center shadow">
              <ShieldCheck className="w-6 h-6 stroke-1.5" />
            </div>
            <span className="text-[10px] text-gold uppercase tracking-[0.2em] font-bold">Secure Access</span>
            <h2 className="text-xl font-serif font-black uppercase text-neutral-950 tracking-wide">Atelier Admin Gate</h2>
            <p className="text-[11px] text-neutral-400 font-sans max-w-xs mx-auto">
              Please connect your authorized retail store credentials to unlock showroom telemetry.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block font-sans">Admin Username *</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. admin"
                className="w-full bg-[#FAF9F5] border border-neutral-100 rounded-xl px-3.5 py-3 text-xs text-neutral-900 focus:outline-[#C5A880] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block font-sans">Secure Access Password *</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password (Hint: lagosgirlyVIP)"
                className="w-full bg-[#FAF9F5] border border-neutral-100 rounded-xl px-3.5 py-3 text-xs text-neutral-900 focus:outline-[#C5A880] focus:outline-none font-mono"
              />
            </div>

            {authError && (
              <div className="flex gap-2 items-center text-rose-500 bg-rose-50 p-3 rounded-xl border border-rose-100/50">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <p className="text-[10px] font-sans font-medium">{authError}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full bg-neutral-950 hover:bg-[#C5A880] text-white py-3.5 rounded-xl text-xs font-bold tracking-[0.1em] uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer shadow"
            >
              {authLoading ? 'Verifying coordinates...' : 'Unlock Admin Board'}
              <ChevronRight className="w-4 h-4 text-[#C5A880]" />
            </button>
          </form>

          {/* Symmetrical helpful footer */}
          <div className="pt-4 border-t border-cream text-center">
            <p className="text-[9px] text-neutral-400 font-sans font-light">
              System credentials must match verified Lekki flagship standards. Contact technical support desk if lost.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Authentic Admin Dashboard Screen
  return (
    <div className="pb-24 max-w-7xl mx-auto px-6 pt-6 select-none font-sans text-left space-y-8 relative">
      
      {/* Symmetrical Header bar */}
      <div className="border-b border-cream pb-4 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-gold">
            <ShieldCheck className="w-5 h-5 stroke-1.5" />
            <span className="text-[10px] uppercase font-bold tracking-widest">Atelier Admin Control Suite</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-serif font-black text-neutral-950 uppercase mt-1 leading-none">
            Lekki Flagship Dashboard
          </h1>
          <p className="text-xs text-neutral-400 font-sans mt-1">Direct backend integration mapping orders, inquiries, and showroom clothes.</p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 select-none">
          <button
            onClick={fetchAdminData}
            disabled={isLoadingData}
            className="p-2.5 rounded-xl bg-white border border-cream hover:bg-neutral-50 text-neutral-700 transition-colors flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
            title="Refresh database entries"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoadingData ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button
            onClick={handleLogout}
            className="p-2.5 rounded-xl bg-rose-50 border border-rose-100 hover:bg-rose-100 text-rose-600 transition-colors flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Lock Console
          </button>
        </div>
      </div>

      {/* Operation alert bar if active */}
      <AnimatePresence>
        {operationMsg && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-emerald-50 text-emerald-700 px-4 py-3 rounded-xl border border-emerald-100 text-xs font-semibold flex items-center gap-2 font-sans"
          >
            <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>{operationMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Symmetrical Bento Grid stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-cream p-5 rounded-3xl flex items-center gap-4 shadow-sm relative overflow-hidden">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center shrink-0">
            <TrendingUp className="w-6 h-6 stroke-1.5" />
          </div>
          <div>
            <p className="text-[10px] text-neutral-400 uppercase tracking-wider font-bold">Total Sales Volume</p>
            <h3 className="text-xl font-bold text-neutral-950 mt-1">₦{calculations.totalRev.toLocaleString()}</h3>
          </div>
          <span className="absolute right-3 top-3 text-[9px] bg-emerald-100/50 text-emerald-800 rounded font-black px-1.5 font-sans uppercase">SECURE</span>
        </div>

        <div className="bg-white border border-cream p-5 rounded-3xl flex items-center gap-4 shadow-sm relative">
          <div className="w-12 h-12 bg-[#C5A880]/10 text-gold rounded-2xl flex items-center justify-center shrink-0">
            <ShoppingBag className="w-6 h-6 stroke-1.5" />
          </div>
          <div>
            <p className="text-[10px] text-neutral-400 uppercase tracking-wider font-bold">Total Bag Orders</p>
            <h3 className="text-xl font-bold text-neutral-950 mt-1">{orders.length}</h3>
          </div>
          <span className="absolute right-3 top-3 text-[9px] bg-[#C5A880]/20 text-neutral-800 rounded font-bold px-1.5 font-sans">{calculations.pendingOrders} PENDING</span>
        </div>

        <div className="bg-white border border-cream p-5 rounded-3xl flex items-center gap-4 shadow-sm relative">
          <div className="w-12 h-12 bg-neutral-100 text-neutral-700 rounded-2xl flex items-center justify-center shrink-0">
            <Package className="w-6 h-6 stroke-1.5" />
          </div>
          <div>
            <p className="text-[10px] text-neutral-400 uppercase tracking-wider font-bold">Showroom Catalog</p>
            <h3 className="text-xl font-bold text-neutral-950 mt-1">{allProducts.length} items</h3>
          </div>
          <span className="absolute right-3 top-3 text-[9px] bg-neutral-100 text-neutral-500 rounded font-bold px-1.5 font-sans">ACTIVE</span>
        </div>

        <div className="bg-white border border-cream p-5 rounded-3xl flex items-center gap-4 shadow-sm relative">
          <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center shrink-0">
            <MessageSquare className="w-6 h-6 stroke-1.5" />
          </div>
          <div>
            <p className="text-[10px] text-neutral-400 uppercase tracking-wider font-bold">Customer Inquiries</p>
            <h3 className="text-xl font-bold text-neutral-950 mt-1">{inquiries.length}</h3>
          </div>
          <span className="absolute right-3 top-3 text-[9px] bg-amber-100 text-amber-700 rounded font-bold px-1.5 font-sans">{calculations.unrepliedInqs} UNREAD</span>
        </div>
      </div>

      {/* Tab selection pill bar */}
      <div className="flex gap-2 border-b border-cream pb-0.5 select-none scrollbar-none overflow-x-auto">
        {[
          { id: 'stats', label: 'Metrics overview' },
          { id: 'orders', label: `Manage Orders (${orders.length})` },
          { id: 'products', label: `Showroom Catalog (${allProducts.length})` },
          { id: 'inquiries', label: `Inquiries (${inquiries.length})` }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`py-3 px-5 text-xs uppercase tracking-wider font-bold transition-all border-b-2 whitespace-nowrap cursor-pointer ${
              activeTab === tab.id
                ? 'border-[#C5A880] text-neutral-950 font-extrabold'
                : 'border-transparent text-neutral-400 hover:text-neutral-600'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Screen Content */}
      <div className="space-y-6">

        {/* 1. METRICS TAB */}
        {activeTab === 'stats' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Live sales activity track log */}
            <div className="lg:col-span-2 bg-white rounded-3xl border border-cream p-6 shadow-sm space-y-4">
              <h3 className="text-sm font-serif font-black tracking-widest text-[#1a1a1a] uppercase">Recent Atelier Sales History</h3>
              {orders.length > 0 ? (
                <div className="space-y-3.5">
                  {orders.slice(0, 4).map((o) => (
                    <div key={o.id} className="flex justify-between items-center text-xs p-3.5 rounded-2xl bg-[#FAF9F5] border border-neutral-100 font-sans">
                      <div className="text-left font-sans">
                        <span className="text-[10px] text-neutral-400 font-sans font-bold block">{new Date(o.createdAt).toLocaleDateString()}</span>
                        <strong className="text-neutral-900 font-bold block font-sans tracking-wide mt-0.5">{o.customerDetails.firstName} {o.customerDetails.lastName} ({o.customerDetails.phone})</strong>
                        <span className="text-[10px] leading-tight text-neutral-500 font-sans block mt-0.5">
                          {o.items.map((it) => `${it.name} (x${it.quantity})`).join(', ')}
                        </span>
                      </div>
                      <div className="text-right">
                        <strong className="text-neutral-900 block font-sans font-black text-xs">₦{o.total.toLocaleString()}</strong>
                        <span className={`text-[8px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded block mt-1.5 w-fit ml-auto ${
                          o.status === 'PENDING' ? 'bg-amber-100 text-amber-800' :
                          o.status === 'DISPATCHED' ? 'bg-[#C5A880]/20 text-neutral-800' :
                          'bg-emerald-100 text-emerald-800'
                        }`}>
                          {o.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-neutral-400 text-center py-8">No retail sales logs registered yet.</p>
              )}
            </div>

            {/* Quick Action links */}
            <div className="bg-[#FAF9F5] rounded-3xl border border-[#FAF9F5]/40 p-6 space-y-4">
              <h3 className="text-sm font-serif font-black tracking-widest uppercase text-neutral-950">Atelier Operations Desk</h3>
              <p className="text-xs text-neutral-500 leading-relaxed font-sans font-light">Direct shortcuts to add brand garments or review guest queries.</p>
              
              <div className="space-y-2 font-sans text-xs">
                <button
                  onClick={openAddModal}
                  className="w-full bg-neutral-950 text-white hover:bg-[#C5A880] py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4 text-gold shrink-0" />
                  Produce New Look
                </button>

                <button
                  onClick={() => setActiveTab('orders')}
                  className="w-full bg-white text-neutral-900 hover:bg-neutral-50 border border-neutral-200 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-neutral-500 shrink-0" />
                  Route Dispatch Couriers
                </button>
              </div>

              <div className="pt-4 border-t border-cream">
                <p className="text-[10px] text-neutral-400 leading-relaxed font-sans font-light">
                  * Lagos sameday delivery policy dictates that orders registered prior to 2:00 PM are queued for fast twilight dispatch automatically.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 2. ORDERS MANAGEMENT TAB */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded-3xl border border-cream shadow-sm p-6 space-y-5">
            <h3 className="text-sm font-serif font-black tracking-widest text-[#1a1a1a] uppercase border-b border-[#faf9f5] pb-2">Active Store Orders</h3>
            {orders.length > 0 ? (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="border border-cream rounded-2xl p-4 space-y-4 text-xs font-sans">
                    {/* Header line order details */}
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-[#faf9f5] pb-3">
                      <div>
                        <span className="text-[9px] text-[#C5A880] tracking-widest uppercase font-bold">Secure ID: {order.id}</span>
                        <p className="text-neutral-900 font-bold block font-sans text-sm mt-0.5">
                          {order.customerDetails.firstName} {order.customerDetails.lastName}
                        </p>
                        <p className="text-[10px] text-neutral-400 font-sans mt-0.5">
                          Placed on: {new Date(order.createdAt).toLocaleString()} via <span className="uppercase font-extrabold">{order.paymentGateway}</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0 select-none">
                        <span className="text-[10px] text-neutral-500 font-sans">Courier Status:</span>
                        <select
                          value={order.status}
                          onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value as any)}
                          className="bg-[#FAF9F5] border border-neutral-100 text-[10px] font-bold uppercase rounded-lg px-2 py-1.5 focus:outline-none"
                        >
                          <option value="PENDING">Pending (Lekki Store)</option>
                          <option value="DISPATCHED">Dispatched (Courier Box)</option>
                          <option value="DELIVERED">Delivered (Aunty Signed)</option>
                        </select>
                      </div>
                    </div>

                    {/* Symmetrical split column layout (Items vs Destination shipping) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 leading-relaxed">
                      {/* Products column lists */}
                      <div className="space-y-2 border-r border-[#faf9f5] pr-2">
                        <p className="text-[10px] text-neutral-400 uppercase tracking-widest font-black leading-none">Ordered Wardrobe items</p>
                        <div className="space-y-1.5 pt-1">
                          {order.items.map((it, idx) => (
                            <div key={idx} className="flex justify-between items-center text-xs text-neutral-800">
                              <span>
                                {it.name} <strong className="text-neutral-900 font-bold">({it.selectedColor} / {it.selectedSize.replace('(S-XXL)', '')})</strong> x {it.quantity}
                              </span>
                              <span className="font-bold text-neutral-900">₦{(it.price * it.quantity).toLocaleString()}</span>
                            </div>
                          ))}
                        </div>
                        <div className="pt-2 border-t border-[#faf9f5] flex justify-between font-bold text-neutral-950 font-sans">
                          <span>Invoice Total</span>
                          <span>₦{order.total.toLocaleString()}</span>
                        </div>
                      </div>

                      {/* Destiny logistics shipping info */}
                      <div className="space-y-1 text-left font-sans font-light">
                        <p className="text-[10px] text-neutral-400 uppercase tracking-widest font-black leading-none pb-1">Destination Logistics</p>
                        <p><strong className="font-bold text-neutral-800">Telephone:</strong> {order.customerDetails.phone}</p>
                        <p><strong className="font-bold text-neutral-800">Email:</strong> {order.customerDetails.email}</p>
                        <p><strong className="font-bold text-neutral-800">Physical Address:</strong> {order.customerDetails.address}, {order.customerDetails.city}</p>
                        {order.customerDetails.notes && (
                          <p className="bg-[#FAF9F5] px-2.5 py-1.5 rounded-lg text-[10px] text-neutral-500 italic mt-1 font-sans">
                            " {order.customerDetails.notes} "
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-neutral-400 text-center py-10">No active boutique transactions stored.</p>
            )}
          </div>
        )}

        {/* 3. SHOWROOM CATALOG CRUD TAB */}
        {activeTab === 'products' && (
          <div className="bg-white rounded-3xl border border-cream shadow-sm p-6 space-y-6">
            <div className="flex justify-between items-center border-b border-[#faf9f5] pb-3">
              <h3 className="text-sm font-serif font-black tracking-widest text-[#1a1a1a] uppercase">Luxury Products Index</h3>
              <button
                onClick={openAddModal}
                className="bg-neutral-900 hover:bg-[#C5A880] text-white px-4 py-2 text-[10px] font-bold uppercase rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Produce New Look
              </button>
            </div>

            {/* List index of clothes */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-xs">
              {allProducts.map((p) => (
                <div key={p.id} className="border border-cream rounded-2xl p-4 flex gap-4 bg-[#FAF9F5] shadow-sm select-none relative hover:border-[#C5A880] transition-colors">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="w-16 h-20 object-cover rounded-xl shrink-0 border border-neutral-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-grow flex flex-col justify-between text-left">
                    <div>
                      <p className="text-[10px] text-gold uppercase tracking-widest font-black leading-none">{p.material}</p>
                      <h4 className="text-sm font-serif font-bold text-neutral-900 uppercase tracking-wide mt-1.5 line-clamp-1">{p.name}</h4>
                      <p className="text-xs font-bold text-neutral-950 mt-1">₦{p.price.toLocaleString()}</p>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-[#faf9f5]">
                      <button
                        onClick={() => openEditModal(p)}
                        className="p-1 px-2.5 rounded-lg bg-neutral-900 hover:bg-[#C5A880] text-white flex items-center gap-1.5 text-[10px] uppercase font-bold transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-3 h-3" />
                        Edit Look
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(p.id)}
                        className="p-1.5 rounded-lg text-neutral-400 hover:text-rose-500 hover:bg-rose-50 transition-colors cursor-pointer"
                        title="Delete product"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. CUSTOMER INQUIRIES TAB */}
        {activeTab === 'inquiries' && (
          <div className="bg-white rounded-3xl border border-cream shadow-sm p-6 space-y-5">
            <h3 className="text-sm font-serif font-black tracking-widest text-[#1a1a1a] uppercase border-b border-[#faf9f5] pb-2">Active Inquiries</h3>
            {inquiries.length > 0 ? (
              <div className="space-y-4">
                {inquiries.map((inq) => (
                  <div key={inq.id} className="border border-cream rounded-2xl p-4 space-y-3.5 text-xs font-sans">
                    <div className="flex justify-between items-center border-b border-[#faf9f5] pb-2">
                      <div>
                        <span className="text-[10px] text-neutral-400 font-sans block">{new Date(inq.createdAt).toLocaleString()}</span>
                        <strong className="text-neutral-900 text-sm font-serif mt-1 block uppercase">{inq.name}</strong>
                        {inq.phone && <p className="text-[10px] text-neutral-500 font-sans mt-0.5">WhatsApp hotline: {inq.phone} • Email: {inq.email}</p>}
                      </div>

                      <button
                        onClick={() => handleToggleInquiryReply(inq.id)}
                        className={`text-[9px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full transition-colors cursor-pointer flex items-center gap-1 ${
                          inq.replied
                            ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                            : 'bg-amber-100 text-amber-700 border border-amber-200'
                        }`}
                      >
                        {inq.replied ? (
                          <>
                            <CheckCircle className="w-3 h-3" />
                            Replied Checked
                          </>
                        ) : (
                          <>
                            <Clock className="w-3 h-3" />
                            Awaiting Response
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-neutral-700 bg-[#FAF9F5] p-3 rounded-xl italic font-sans leading-relaxed">
                      " {inq.message} "
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-neutral-400 text-center py-10">No custom styling inquiries recorded.</p>
            )}
          </div>
        )}
      </div>

      {/* 5. ADD / EDIT PRODUCT MODAL (CRUD POPUP) OVERLAY */}
      <AnimatePresence>
        {showProductModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/60 backdrop-blur-sm overflow-y-auto select-none font-sans text-left">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white border border-[#faf9f5] rounded-3xl p-6 md:p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl space-y-6"
            >
              <div className="flex justify-between items-center border-b border-[#faf9f5] pb-3 select-none">
                <div>
                  <span className="text-[10px] text-gold uppercase tracking-widest font-black block font-sans">Catalog Editor</span>
                  <h3 className="text-lg font-serif font-black uppercase text-neutral-950 tracking-wide">
                    {editingProduct ? 'Update Runway Coordinate' : 'Introduce New Look'}
                  </h3>
                </div>
                <button
                  onClick={() => setShowProductModal(false)}
                  className="p-1 px-3 py-1 bg-neutral-100 text-xs font-extrabold rounded-lg hover:bg-neutral-200 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleProductSubmit} className="space-y-4 text-xs font-sans">
                {/* 1. Name and Price ROW */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block">Product Name *</label>
                    <input
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="e.g. Tiwa Silk Boubou"
                      className="w-full bg-[#FAF9F5] border border-neutral-100 rounded-xl px-3 py-2.5 focus:outline-[#C5A880] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block">Price (₦) *</label>
                      <input
                        type="number"
                        required
                        value={formPrice}
                        onChange={(e) => setFormPrice(Number(e.target.value))}
                        className="w-full bg-[#FAF9F5] border border-neutral-100 rounded-xl px-3 py-2.5 focus:outline-[#C5A880] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block">Old Price (₦)</label>
                      <input
                        type="number"
                        value={formOldPrice || ''}
                        onChange={(e) => setFormOldPrice(e.target.value ? Number(e.target.value) : undefined)}
                        placeholder="Optional"
                        className="w-full bg-[#FAF9F5] border border-neutral-100 rounded-xl px-3 py-2.5 focus:outline-[#C5A880] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Material and category selection row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block">Fabric / Material *</label>
                    <input
                      type="text"
                      required
                      value={formMaterial}
                      onChange={(e) => setFormMaterial(e.target.value)}
                      placeholder="e.g. Mulberry raw silk"
                      className="w-full bg-[#FAF9F5] border border-neutral-100 rounded-xl px-3 py-2.5 focus:outline-[#C5A880] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block">Category Name *</label>
                    <input
                      type="text"
                      required
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value)}
                      placeholder="e.g. Luxury Dresses"
                      className="w-full bg-[#FAF9F5] border border-neutral-100 rounded-xl px-3 py-2.5 focus:outline-[#C5A880] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block">Collection Group *</label>
                    <select
                      value={formCollection}
                      onChange={(e) => setFormCollection(e.target.value as any)}
                      className="w-full bg-[#FAF9F5] border border-neutral-100 rounded-xl px-3 py-2.5 focus:outline-[#C5A880] focus:outline-none"
                    >
                      <option value="women">Women Clothing</option>
                      <option value="kids">Kids Wear</option>
                      <option value="totes">Oversized Totes</option>
                      <option value="girlbands">Boutique Girl Bags</option>
                      <option value="accessories">Premium Accessories</option>
                    </select>
                  </div>
                </div>

                {/* 3. Sizes and colors split list */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block">Sizes (comma-separated) *</label>
                    <input
                      type="text"
                      required
                      value={formSizesInput}
                      onChange={(e) => setFormSizesInput(e.target.value)}
                      placeholder="Free Size, S, M, L"
                      className="w-full bg-[#FAF9F5] border border-neutral-100 rounded-xl px-3 py-2.5 focus:outline-[#C5A880] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block">Colors (comma separated) *</label>
                    <input
                      type="text"
                      required
                      value={formColorsInput}
                      onChange={(e) => setFormColorsInput(e.target.value)}
                      placeholder="Onyx Gold, Champagne Cream"
                      className="w-full bg-[#FAF9F5] border border-neutral-100 rounded-xl px-3 py-2.5 focus:outline-[#C5A880] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block">Tags (comma separated) *</label>
                    <input
                      type="text"
                      required
                      value={formTagsInput}
                      onChange={(e) => setFormTagsInput(e.target.value)}
                      placeholder="HOT, BEST SELLER"
                      className="w-full bg-[#FAF9F5] border border-neutral-100 rounded-xl px-3 py-2.5 focus:outline-[#C5A880] focus:outline-none"
                    />
                  </div>
                </div>

                {/* 4. Description */}
                <div className="space-y-1">
                  <label className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block">Short Room Description *</label>
                  <textarea
                    required
                    rows={2}
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    placeholder="Describe the silhouette weight, movement, or texture of the drape..."
                    className="w-full bg-[#FAF9F5] border border-neutral-100 rounded-xl px-3 py-2.5 focus:outline-[#C5A880] focus:outline-none font-sans"
                  />
                </div>

                {/* 5. Details checklist (line by line) */}
                <div className="space-y-1">
                  <label className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block">Seam Details / Sourcing (one item per line) *</label>
                  <textarea
                    required
                    rows={3}
                    value={formDetailsInput}
                    onChange={(e) => setFormDetailsInput(e.target.value)}
                    placeholder="e.g. 100% Raw silk weave&#10;Stitched securely in Lekki workshop"
                    className="w-full bg-[#FAF9F5] border border-neutral-100 rounded-xl px-3 py-2.5 focus:outline-[#C5A880] focus:outline-none font-sans"
                  />
                </div>

                {/* 6. Image URLs (line by line) */}
                <div className="space-y-1">
                  <label className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block">Product Visual Images (one URL per line) *</label>
                  <textarea
                    required
                    rows={2}
                    value={formImagesInput}
                    onChange={(e) => setFormImagesInput(e.target.value)}
                    placeholder="e.g. https://images.unsplash.com/photo-1515886657613-9f3515b0c78f"
                    className="w-full bg-[#FAF9F5] border border-neutral-100 rounded-xl px-3 py-2.5 focus:outline-[#C5A880] focus:outline-none font-sans font-mono"
                  />
                </div>

                {/* Save controls */}
                <button
                  type="submit"
                  className="w-full bg-neutral-950 hover:bg-[#C5A880] text-white py-4 rounded-xl text-xs font-bold tracking-[0.15em] uppercase transition-colors text-center cursor-pointer shadow-lg mt-4 block"
                >
                  {editingProduct ? 'Commit Symmetrical Changes' : 'Broadcast New Coordinates'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
