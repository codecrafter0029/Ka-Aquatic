import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Image as ImageIcon, Video, Check, Trash2, Tag, Percent, Star, Loader2, Edit, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { api } from '../utils/api';

export const Admin = () => {
  const { products, user, triggerToast, refreshProducts, isAuthLoading } = useCart();
  const navigate = useNavigate();

  // Form states
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [category, setCategory] = useState('fish');
  const [price, setPrice] = useState('');
  const [rating, setRating] = useState('4.5');
  const [isNewProduct, setIsNewProduct] = useState(false);
  const [tagsInput, setTagsInput] = useState('');
  const [description, setDescription] = useState('');
  const [orders, setOrders] = useState([]);
  const [isOrdersLoading, setIsOrdersLoading] = useState(false);
  
  // Edit State
  const [editingProduct, setEditingProduct] = useState(null); // null means add mode

  // Media states
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isImageUploading, setIsImageUploading] = useState(false);

  const [imageFile2, setImageFile2] = useState(null);
  const [imagePreview2, setImagePreview2] = useState('');
  const [imageUrl2, setImageUrl2] = useState('');
  const [isImageUploading2, setIsImageUploading2] = useState(false);

  const [imageFile3, setImageFile3] = useState(null);
  const [imagePreview3, setImagePreview3] = useState('');
  const [imageUrl3, setImageUrl3] = useState('');
  const [isImageUploading3, setIsImageUploading3] = useState(false);

  const [videoFile, setVideoFile] = useState(null);
  const [videoPreview, setVideoPreview] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [isVideoUploading, setIsVideoUploading] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState('add'); // 'add' or 'manage'
  const [selectedProductIds, setSelectedProductIds] = useState([]);

  // Redirect if not logged in or not admin to separate login page
  React.useEffect(() => {
    if (isAuthLoading) return;

    const token = localStorage.getItem('token');
    if (!token) {
      triggerToast('Access denied. Admin authorization required.');
      navigate('/admin-login');
    } else if (!user || !user.email || !user.email.toLowerCase().includes('admin')) {
      triggerToast('Access denied. Admin authorization required.');
      navigate('/admin-login');
    }
  }, [user, isAuthLoading, navigate]);
  
  const fetchAdminOrders = async () => {
    setIsOrdersLoading(true);
    try {
      const data = await api.getAllOrders();
      setOrders(data);
    } catch (err) {
      console.error(err);
      triggerToast(err.message || 'Failed to fetch admin orders.');
    } finally {
      setIsOrdersLoading(false);
    }
  };

  React.useEffect(() => {
    if (activeTab === 'orders') {
      fetchAdminOrders();
    }
  }, [activeTab]);

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      await api.updateOrderStatus(orderId, newStatus);
      triggerToast(`Order ${orderId} updated to ${newStatus}`);
      fetchAdminOrders();
    } catch (err) {
      console.error(err);
      triggerToast(err.message || 'Failed to update order status.');
    }
  };

  // Categories list matching CategoryNav
  const categoriesList = [
    { id: 'fish', label: 'Breeder Fish' },
    { id: 'accessories', label: 'Hardware' },
    { id: 'toys', label: 'Breeder Toys' },
    { id: 'net', label: 'Breeder Net' },
    { id: 'foods', label: 'Fish Foods' },
    { id: 'plants', label: 'Aquatic Plants' },
    { id: 'sands', label: 'Bio Sands' },
    { id: 'filter', label: 'Canister Filter' },
    { id: 'rocks', label: 'Breeder Rocks' }
  ];

  // Reset form helper
  const handleResetForm = () => {
    setId('');
    setName('');
    setCategory('fish');
    setPrice('');
    setRating('4.5');
    setIsNewProduct(false);
    setTagsInput('');
    setDescription('');
    
    setImageFile(null);
    setImagePreview('');
    setImageUrl('');
    
    setImageFile2(null);
    setImagePreview2('');
    setImageUrl2('');
    
    setImageFile3(null);
    setImagePreview3('');
    setImageUrl3('');
    
    setVideoFile(null);
    setVideoPreview('');
    setVideoUrl('');

    setEditingProduct(null);
    setSelectedProductIds([]);
  };

  // Start Editing a Product
  const handleStartEdit = (product) => {
    setEditingProduct(product);
    setId(product.id);
    setName(product.name);
    setCategory(product.category);
    setPrice(product.price.toString());
    setRating(product.rating.toString());
    setIsNewProduct(product.isNew || false);
    setTagsInput(product.tags ? product.tags.join(', ') : '');
    setDescription(product.description || '');
    
    // Pre-fill image fields
    setImageUrl(product.image || '');
    setImagePreview(product.image || '');
    
    setImageUrl2(product.image2 || '');
    setImagePreview2(product.image2 || '');
    
    setImageUrl3(product.image3 || '');
    setImagePreview3(product.image3 || '');
    
    setVideoUrl(product.video || '');
    setVideoPreview(product.video || '');

    setActiveTab('add'); // Switch to the form view
    triggerToast(`Loaded product "${product.name}" for editing`);
  };

  const handleCancelEdit = () => {
    handleResetForm();
    setActiveTab('manage');
  };

  // Handle Image Upload 1
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));

    setIsImageUploading(true);
    try {
      const response = await api.uploadFile(file);
      setImageUrl(response.url);
      triggerToast('First image uploaded successfully!');
    } catch (err) {
      console.error(err);
      triggerToast(err.message || 'Failed to upload image 1.');
    } finally {
      setIsImageUploading(false);
    }
  };

  // Handle Image Upload 2
  const handleImageChange2 = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImageFile2(file);
    setImagePreview2(URL.createObjectURL(file));

    setIsImageUploading2(true);
    try {
      const response = await api.uploadFile(file);
      setImageUrl2(response.url);
      triggerToast('Second image uploaded successfully!');
    } catch (err) {
      console.error(err);
      triggerToast(err.message || 'Failed to upload image 2.');
    } finally {
      setIsImageUploading2(false);
    }
  };

  // Handle Image Upload 3
  const handleImageChange3 = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImageFile3(file);
    setImagePreview3(URL.createObjectURL(file));

    setIsImageUploading3(true);
    try {
      const response = await api.uploadFile(file);
      setImageUrl3(response.url);
      triggerToast('Third image uploaded successfully!');
    } catch (err) {
      console.error(err);
      triggerToast(err.message || 'Failed to upload image 3.');
    } finally {
      setIsImageUploading3(false);
    }
  };

  // Handle Video Upload
  const handleVideoChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setVideoFile(file);
    setVideoPreview(URL.createObjectURL(file));

    setIsVideoUploading(true);
    try {
      const response = await api.uploadFile(file);
      setVideoUrl(response.url);
      triggerToast('Product video uploaded successfully!');
    } catch (err) {
      console.error(err);
      triggerToast(err.message || 'Failed to upload video.');
    } finally {
      setIsVideoUploading(false);
    }
  };

  // Handle Form Submit (Create or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!id || !name || !price || !imageUrl) {
      triggerToast('Please fill in id, name, price, and upload at least one image.');
      return;
    }

    setIsSubmitting(true);
    try {
      const productData = {
        id,
        category,
        name,
        price: parseFloat(price),
        rating: parseFloat(rating) || 4.5,
        isNew: isNewProduct,
        image: imageUrl,
        image2: imageUrl2,
        image3: imageUrl3,
        video: videoUrl,
        tags: tagsInput.split(',').map(tag => tag.trim().toLowerCase()).filter(tag => tag !== ''),
        description: description
      };

      if (editingProduct) {
        // Edit flow
        await api.updateProduct(editingProduct.id, productData);
        triggerToast('Product updated successfully in MongoDB!');
      } else {
        // Create flow
        await api.createProduct(productData);
        triggerToast('Product added successfully to MongoDB!');
      }
      
      handleResetForm();
      await refreshProducts();
      setActiveTab('manage');

    } catch (err) {
      console.error(err);
      triggerToast(err.message || 'Failed to save product details.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteProduct = async (productCustomId) => {
    if (!window.confirm(`Are you sure you want to delete product "${productCustomId}"?`)) return;

    try {
      const res = await fetch(`http://localhost:5000/api/products/${productCustomId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to delete');
      triggerToast('Product deleted from MongoDB!');
      await refreshProducts();
    } catch (err) {
      console.error(err);
      triggerToast(err.message || 'Error deleting product.');
    }
  };

  const handleBulkDelete = async () => {
    if (selectedProductIds.length === 0) return;
    if (!window.confirm(`Are you sure you want to delete the ${selectedProductIds.length} selected products?`)) return;

    setIsSubmitting(true);
    try {
      await Promise.all(
        selectedProductIds.map(id =>
          fetch(`http://localhost:5000/api/products/${id}`, {
            method: 'DELETE',
            headers: {
              'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
          })
        )
      );
      triggerToast(`Successfully deleted ${selectedProductIds.length} products!`);
      setSelectedProductIds([]);
      await refreshProducts();
    } catch (err) {
      console.error(err);
      triggerToast('Error occurred during bulk deletion.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isAuthLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 animate-fade-in select-none">
        <Loader2 className="w-10 h-10 animate-spin text-[#3a0ca3]" />
        <span className="text-sm font-semibold text-slate-400">Verifying administrator session...</span>
      </div>
    );
  }

  if (!user || !user.email || !user.email.toLowerCase().includes('admin')) {
    return null;
  }

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {/* Return to shop */}
      <div className="flex items-center">
        <Link
          to="/"
          className="flex items-center gap-2 text-[#3a0ca3] font-bold text-sm hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Store</span>
        </Link>
      </div>

      <div className="max-w-4xl mx-auto w-full flex flex-col gap-6">
        <div className="px-2 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-800">
              Admin Dashboard
            </h2>
            <p className="text-sm font-semibold text-slate-400 mt-1">
              Add or edit products, upload multiple high-res images & videos, and manage catalog.
            </p>
          </div>
          
          {/* Tabs */}
          <div className="flex bg-slate-100 p-1.5 rounded-2xl gap-1.5">
            <button
              onClick={() => setActiveTab('add')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer border-none ${
                activeTab === 'add'
                  ? 'bg-white text-[#3a0ca3] shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {editingProduct ? 'Edit Product' : 'Add Product'}
            </button>
            <button
              onClick={() => {
                setActiveTab('manage');
                if (editingProduct) handleResetForm(); // Cancel edits if clicking catalog list
              }}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer border-none ${
                activeTab === 'manage'
                  ? 'bg-white text-[#3a0ca3] shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Manage Catalog ({products.length})
            </button>
            <button
              onClick={() => {
                setActiveTab('orders');
                if (editingProduct) handleResetForm();
              }}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer border-none ${
                activeTab === 'orders'
                  ? 'bg-white text-[#3a0ca3] shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Manage Orders
            </button>
          </div>
        </div>

        {activeTab === 'add' ? (
          /* Add/Edit Product Form */
          <form onSubmit={handleSubmit} className="bg-white rounded-[30px] border border-slate-100 shadow-[0_8px_24px_rgba(58, 12, 163,0.04)] p-8 flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-slate-50 pb-3">
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-wide">
                {editingProduct ? `Edit Product Form (ID: ${editingProduct.id})` : 'New Product Details'}
              </h3>
              {editingProduct && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="flex items-center gap-1 text-xs font-bold text-red-500 hover:text-red-600 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-xl border-none cursor-pointer transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Cancel Editing</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Product ID */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                  Product ID Code (Unique, e.g. f5, a4, t4)
                </label>
                <input
                  type="text"
                  placeholder="f5"
                  value={id}
                  onChange={(e) => setId(e.target.value)}
                  disabled={!!editingProduct} // Disable modifying the custom key for compatibility
                  className={`w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-[#3a0ca3] focus:ring-4 focus:ring-[#3a0ca3]/10 text-sm font-semibold outline-none transition-all placeholder:text-slate-300 ${
                    editingProduct ? 'bg-slate-50 text-slate-400 cursor-not-allowed' : ''
                  }`}
                  required
                />
              </div>

              {/* Product Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                  Product Name
                </label>
                <input
                  type="text"
                  placeholder="Super Red Devil Discus Fish"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-[#3a0ca3] focus:ring-4 focus:ring-[#3a0ca3]/10 text-sm font-semibold outline-none transition-all placeholder:text-slate-300"
                  required
                />
              </div>

              {/* Category Selection */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                  Store Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-[#3a0ca3] focus:ring-4 focus:ring-[#3a0ca3]/10 text-sm font-semibold outline-none transition-all bg-white"
                >
                  {categoriesList.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.label}</option>
                  ))}
                </select>
              </div>

              {/* Price */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                  Price (₹ INR)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.01"
                    placeholder="29.99"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-[#3a0ca3] focus:ring-4 focus:ring-[#3a0ca3]/10 text-sm font-semibold outline-none transition-all placeholder:text-slate-300"
                    required
                  />
                  <Percent className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                </div>
              </div>

              {/* Rating */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                  Initial Rating (1.0 to 5.0)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.1"
                    min="1.0"
                    max="5.0"
                    placeholder="4.8"
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-[#3a0ca3] focus:ring-4 focus:ring-[#3a0ca3]/10 text-sm font-semibold outline-none transition-all"
                  />
                  <Star className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 fill-amber-400 stroke-amber-400" />
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                  Tags (Comma separated)
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="freshwater, colorful, breeding, large"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-[#3a0ca3] focus:ring-4 focus:ring-[#3a0ca3]/10 text-sm font-semibold outline-none transition-all placeholder:text-slate-300"
                  />
                  <Tag className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                </div>
              </div>

              {/* Description */}
              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                  Product Description
                </label>
                <textarea
                  placeholder="Describe this product's features, breeding lineage, requirements, or other specifications..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows="4"
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-[#3a0ca3] focus:ring-4 focus:ring-[#3a0ca3]/10 text-sm font-semibold outline-none transition-all placeholder:text-slate-300 resize-none"
                />
              </div>
            </div>

            {/* Is New Product Checkbox */}
            <label className="flex items-center gap-2 text-xs font-extrabold text-slate-500 cursor-pointer select-none uppercase tracking-wider">
              <input
                type="checkbox"
                checked={isNewProduct}
                onChange={(e) => setIsNewProduct(e.target.checked)}
                className="w-4 h-4 accent-[#3a0ca3]"
              />
              <span>Mark product with "New" Tag badge</span>
            </label>

            {/* Image & Video Upload Section */}
            <div className="border-t border-slate-100 pt-6 flex flex-col gap-6">
              <div>
                <h4 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">Product Media</h4>
                <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Upload up to 3 high-res images and 1 video loop for the product gallery.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Image 1 Drag & Drop / Upload */}
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                    Primary Image (Required)
                  </label>
                  
                  <div className="border-2 border-dashed border-slate-200 hover:border-[#3a0ca3] rounded-2xl p-4 transition-all bg-slate-50 flex flex-col items-center justify-center text-center gap-2 cursor-pointer relative overflow-hidden h-36">
                    {imagePreview ? (
                      <img src={imagePreview} alt="Preview 1" className="w-full h-full object-cover absolute inset-0" />
                    ) : (
                      <>
                        <ImageIcon className="w-8 h-8 text-slate-400" />
                        <div>
                          <p className="text-[10px] font-bold text-slate-600">Choose Image 1</p>
                        </div>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    {isImageUploading && (
                      <div className="absolute inset-0 bg-slate-900/60 flex flex-col items-center justify-center text-white gap-2">
                        <Loader2 className="w-5 h-5 animate-spin" />
                      </div>
                    )}
                  </div>
                  {imageUrl && (
                    <span className="text-[9px] font-extrabold text-emerald-600 flex items-center gap-1 truncate max-w-full">
                      <Check className="w-3 h-3 shrink-0" /> Image 1 Active
                    </span>
                  )}
                </div>

                {/* Image 2 Drag & Drop / Upload */}
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                    Second Image (Optional)
                  </label>
                  
                  <div className="border-2 border-dashed border-slate-200 hover:border-[#3a0ca3] rounded-2xl p-4 transition-all bg-slate-50 flex flex-col items-center justify-center text-center gap-2 cursor-pointer relative overflow-hidden h-36">
                    {imagePreview2 ? (
                      <img src={imagePreview2} alt="Preview 2" className="w-full h-full object-cover absolute inset-0" />
                    ) : (
                      <>
                        <ImageIcon className="w-8 h-8 text-slate-400" />
                        <div>
                          <p className="text-[10px] font-bold text-slate-600">Choose Image 2</p>
                        </div>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange2}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    {isImageUploading2 && (
                      <div className="absolute inset-0 bg-slate-900/60 flex flex-col items-center justify-center text-white gap-2">
                        <Loader2 className="w-5 h-5 animate-spin" />
                      </div>
                    )}
                  </div>
                  {imageUrl2 && (
                    <span className="text-[9px] font-extrabold text-emerald-600 flex items-center gap-1 truncate max-w-full">
                      <Check className="w-3 h-3 shrink-0" /> Image 2 Active
                    </span>
                  )}
                </div>

                {/* Image 3 Drag & Drop / Upload */}
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                    Third Image (Optional)
                  </label>
                  
                  <div className="border-2 border-dashed border-slate-200 hover:border-[#3a0ca3] rounded-2xl p-4 transition-all bg-slate-50 flex flex-col items-center justify-center text-center gap-2 cursor-pointer relative overflow-hidden h-36">
                    {imagePreview3 ? (
                      <img src={imagePreview3} alt="Preview 3" className="w-full h-full object-cover absolute inset-0" />
                    ) : (
                      <>
                        <ImageIcon className="w-8 h-8 text-slate-400" />
                        <div>
                          <p className="text-[10px] font-bold text-slate-600">Choose Image 3</p>
                        </div>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange3}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    {isImageUploading3 && (
                      <div className="absolute inset-0 bg-slate-900/60 flex flex-col items-center justify-center text-white gap-2">
                        <Loader2 className="w-5 h-5 animate-spin" />
                      </div>
                    )}
                  </div>
                  {imageUrl3 && (
                    <span className="text-[9px] font-extrabold text-emerald-600 flex items-center gap-1 truncate max-w-full">
                      <Check className="w-3 h-3 shrink-0" /> Image 3 Active
                    </span>
                  )}
                </div>
              </div>

              {/* Video Drag & Drop / Upload */}
              <div className="flex flex-col gap-2 border-t border-slate-50 pt-4">
                <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                  Product Video Loop (Optional)
                </label>
                
                <div className="border-2 border-dashed border-slate-200 hover:border-[#3a0ca3] rounded-2xl p-6 transition-all bg-slate-50 flex flex-col items-center justify-center text-center gap-2 cursor-pointer relative overflow-hidden h-40">
                  {videoPreview ? (
                    <video src={videoPreview} className="w-full h-full object-cover absolute inset-0" muted loop autoPlay />
                  ) : (
                    <>
                      <Video className="w-10 h-10 text-slate-400" />
                      <div>
                        <p className="text-xs font-bold text-slate-600">Drag video file here or click to upload</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">MP4, WEBM formats up to 100MB</p>
                      </div>
                    </>
                  )}
                  <input
                    type="file"
                    accept="video/*"
                    onChange={handleVideoChange}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  {isVideoUploading && (
                    <div className="absolute inset-0 bg-slate-900/60 flex flex-col items-center justify-center text-white gap-2">
                      <Loader2 className="w-6 h-6 animate-spin" />
                      <span className="text-xs font-bold">Uploading Video...</span>
                    </div>
                  )}
                </div>
                {videoUrl && (
                  <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-1">
                    <Check className="w-3 h-3" /> Video Active: {videoUrl}
                  </span>
                )}
              </div>

            </div>

            {/* Form Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || isImageUploading || isImageUploading2 || isImageUploading3 || isVideoUploading}
              className="w-full bg-[#3a0ca3] hover:bg-[#2c087d] text-white font-bold text-sm py-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer border-none disabled:opacity-50 mt-4"
            >
              {isSubmitting ? (
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              ) : (
                <>
                  {editingProduct ? (
                    <>
                      <Check className="w-4 h-4 stroke-[2.5]" />
                      <span>Save Product Updates</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 stroke-[2.5]" />
                      <span>Publish Product to Catalog</span>
                    </>
                  )}
                </>
              )}
            </button>

          </form>
        ) : (
          /* Manage Catalog Table */
          <div className="bg-white rounded-[30px] border border-slate-100 shadow-[0_8px_24px_rgba(58, 12, 163,0.04)] p-6 md:p-8 overflow-hidden">
            {selectedProductIds.length > 0 && (
              <div className="bg-red-50/50 border border-red-100 rounded-2xl p-4 mb-5 flex items-center justify-between animate-fade-in select-none">
                <span className="text-xs font-extrabold text-red-500 uppercase tracking-wider">
                  {selectedProductIds.length} Products Selected
                </span>
                <button
                  type="button"
                  onClick={handleBulkDelete}
                  className="bg-red-500 hover:bg-red-600 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all border-none cursor-pointer flex items-center gap-1.5 shadow-sm"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete Selected</span>
                </button>
              </div>
            )}
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm font-semibold">
                <thead>
                  <tr className="border-b border-slate-100 text-xs font-extrabold text-slate-400 uppercase tracking-wider select-none">
                    <th className="pb-4 pl-2 w-10">
                      <input
                        type="checkbox"
                        checked={products.length > 0 && selectedProductIds.length === products.length}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedProductIds(products.map(p => p.id));
                          } else {
                            setSelectedProductIds([]);
                          }
                        }}
                        className="w-4 h-4 accent-[#3a0ca3] rounded cursor-pointer"
                      />
                    </th>
                    <th className="pb-4">Product</th>
                    <th className="pb-4">Category</th>
                    <th className="pb-4">Price</th>
                    <th className="pb-4">ID Code</th>
                    <th className="pb-4 pr-2 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {products.map((product) => (
                    <tr key={product.id} className={`transition-colors ${selectedProductIds.includes(product.id) ? 'bg-slate-50/70' : 'hover:bg-slate-50/50'}`}>
                      <td className="py-4 pl-2 w-10">
                        <input
                          type="checkbox"
                          checked={selectedProductIds.includes(product.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedProductIds(prev => [...prev, product.id]);
                            } else {
                              setSelectedProductIds(prev => prev.filter(id => id !== product.id));
                            }
                          }}
                          className="w-4 h-4 accent-[#3a0ca3] rounded cursor-pointer"
                        />
                      </td>
                      <td className="py-4 flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden shrink-0 border border-slate-100 flex items-center justify-center text-slate-400">
                          {product.image ? (
                            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                          ) : (
                            <ImageIcon className="w-5 h-5" />
                          )}
                        </div>
                        <div>
                          <div className="text-slate-800 font-bold max-w-[200px] truncate" title={product.name}>
                            {product.name}
                          </div>
                          <div className="text-[10px] text-slate-400">Rating: {product.rating}</div>
                        </div>
                      </td>
                      <td className="py-4 text-slate-500 uppercase text-xs">
                        {product.category}
                      </td>
                      <td className="py-4 font-bold text-slate-800">
                        ₹{(product.price || 0).toFixed(2)}
                      </td>
                      <td className="py-4 text-slate-400 text-xs">
                        {product.id}
                      </td>
                      <td className="py-4 pr-2 text-right">
                        <div className="flex justify-end gap-1.5">
                          <button
                            onClick={() => handleStartEdit(product)}
                            className="p-2 text-[#3a0ca3] hover:text-[#2c087d] hover:bg-[#3a0ca3]/10 rounded-lg transition-colors cursor-pointer border-none"
                            title="Edit Product"
                          >
                            <Edit className="w-4.5 h-4.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            className="p-2 text-red-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer border-none"
                            title="Delete from Catalog"
                          >
                            <Trash2 className="w-4.5 h-4.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {products.length === 0 && (
                    <tr>
                      <td colSpan="6" className="py-8 text-center text-slate-400 font-bold">
                        No products available in the database.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="bg-white rounded-[30px] border border-slate-100 shadow-[0_8px_24px_rgba(58, 12, 163,0.04)] p-6 md:p-8 overflow-hidden animate-fade-in">
            <div className="flex items-center justify-between border-b border-slate-50 pb-3 mb-6 select-none">
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-wide">
                Customer Orders
              </h3>
              <span className="text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-xl">
                Total Orders: {orders.length}
              </span>
            </div>
            
            {isOrdersLoading ? (
              <div className="flex flex-col items-center justify-center py-20 gap-4">
                <Loader2 className="w-10 h-10 animate-spin text-[#3a0ca3]" />
                <span className="text-sm font-semibold text-slate-400 animate-pulse">Loading orders catalog...</span>
              </div>
            ) : orders.length === 0 ? (
              <div className="text-center py-20 text-slate-400 font-bold select-none">
                No customer orders recorded yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm font-semibold">
                  <thead>
                    <tr className="border-b border-slate-100 text-xs font-extrabold text-slate-400 uppercase tracking-wider select-none">
                      <th className="pb-4">Order ID</th>
                      <th className="pb-4">Date</th>
                      <th className="pb-4">Customer Email</th>
                      <th className="pb-4">Ordered Items</th>
                      <th className="pb-4">Amount</th>
                      <th className="pb-4">Current Status</th>
                      <th className="pb-4 pr-2 text-right">Change Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {orders.map((order) => (
                      <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-4 font-extrabold text-slate-800 text-xs select-all">
                          {order.id}
                        </td>
                        <td className="py-4 text-slate-400 text-xs select-none">
                          {order.date}
                        </td>
                        <td className="py-4">
                          <div className="text-slate-700 text-xs font-bold truncate max-w-[180px]" title={order.userEmail}>
                            {order.userEmail}
                          </div>
                        </td>
                        <td className="py-4">
                          <div className="flex flex-col gap-1.5 max-w-[250px]">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="text-xs text-slate-600 flex justify-between gap-4">
                                <span className="truncate font-medium">{item.name}</span>
                                <span className="text-slate-400 shrink-0 font-bold select-none">x{item.quantity}</span>
                              </div>
                            ))}
                          </div>
                        </td>
                        <td className="py-4 font-black text-slate-800 text-xs select-none">
                          ₹{(order.total || 0).toFixed(2)}
                        </td>
                        <td className="py-4">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider select-none ${
                            order.status === 'Delivered' 
                              ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
                              : order.status === 'Shipped' 
                              ? 'bg-amber-50 text-amber-600 border border-amber-100' 
                              : 'bg-indigo-50 text-indigo-600 border border-indigo-100'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              order.status === 'Delivered' 
                                ? 'bg-emerald-500' 
                                : order.status === 'Shipped' 
                                ? 'bg-amber-500' 
                                : 'bg-indigo-500'
                            }`} />
                            {order.status}
                          </span>
                        </td>
                        <td className="py-4 pr-2 text-right">
                          <select
                            value={order.status}
                            onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                            className="text-xs font-bold py-1.5 px-2.5 rounded-xl border border-slate-200 focus:border-[#3a0ca3] focus:ring-4 focus:ring-[#3a0ca3]/10 outline-none transition-all bg-white cursor-pointer"
                          >
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
