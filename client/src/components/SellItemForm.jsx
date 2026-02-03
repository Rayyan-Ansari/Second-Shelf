import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Package, DollarSign, Tag, Phone, Mail, Zap } from 'lucide-react';
import { itemAPI } from '../services/api';
import toast from 'react-hot-toast';

const SellItemForm = ({ isOpen, onClose, onItemAdded }) => {
  const [formData, setFormData] = useState({
    itemName: '',
    price: '',
    condition: 'Used',
    contactInfo: '',
    isFree: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name === 'isFree') {
      setFormData(prev => ({
        ...prev,
        isFree: checked,
        price: checked ? 'Free' : ''
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const itemData = {
        itemName: formData.itemName,
        price: formData.price,
        condition: formData.condition,
        contactInfo: formData.contactInfo
      };

      await itemAPI.createItem(itemData);
      toast.success('TRANSACTION_SUCCESS: Item listed successfully!');
      
      setFormData({
        itemName: '',
        price: '',
        condition: 'Used',
        contactInfo: '',
        isFree: false
      });
      
      if (onItemAdded) {
        onItemAdded();
      }
      
      onClose();
    } catch (error) {
      console.error('Error creating item:', error);
      toast.error(error.response?.data?.message || 'SYSTEM_ERROR: Failed to list item');
    } finally {
      setIsSubmitting(false);
    }
  };

  const modalVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8,
      rotateX: 15
    },
    visible: {
      opacity: 1,
      scale: 1,
      rotateX: 0,
      transition: {
        duration: 0.4,
        cubicBezier: [0.34, 1.56, 0.64, 1]
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      rotateX: 15,
      transition: { duration: 0.3 }
    }
  };

  const formFieldVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.3,
        cubicBezier: [0.34, 1.56, 0.64, 1]
      }
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        />
        
        {/* Modal */}
        <motion.div
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="relative w-full max-w-md mx-auto"
        >
          <div className="glass-card rounded-2xl p-8 border border-dark-border/50 tech-border">
            {/* Header */}
            <motion.div 
              className="flex items-center justify-between mb-8"
              variants={formFieldVariants}
            >
              <div>
                <h2 className="text-3xl font-display neon-text tracking-wider mb-2">
                  NEW ITEM
                </h2>
                <p className="text-xs font-tech text-dark-muted tracking-widest uppercase">
                  Input Transaction Data
                </p>
              </div>
              <motion.button
                onClick={onClose}
                className="p-3 tech-border rounded-lg hover:bg-dark-bg/50 transition-all"
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <X className="w-5 h-5 text-dark-muted" />
              </motion.button>
            </motion.div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Item Name */}
              <motion.div variants={formFieldVariants} custom={0}>
                <label className="floating-label">
                  <Package className="absolute left-2 top-2.5 w-4 h-4" />
                  ITEM_NAME
                </label>
                <input
                  type="text"
                  name="itemName"
                  value={formData.itemName}
                  onChange={handleChange}
                  required
                  placeholder="Enter item designation..."
                  className="data-field pt-6"
                />
              </motion.div>

              {/* Price */}
              <motion.div variants={formFieldVariants} custom={1}>
                <label className="floating-label">
                  <DollarSign className="absolute left-2 top-2.5 w-4 h-4" />
                  PRICE_VALUE
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    required
                    placeholder="0.00"
                    disabled={formData.isFree}
                    className="data-field pt-6 flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                  <motion.label 
                    className="flex items-center gap-2 cursor-pointer tech-border px-3 py-2 rounded-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <input
                      type="checkbox"
                      name="isFree"
                      checked={formData.isFree}
                      onChange={handleChange}
                      className="w-4 h-4 text-accent-primary rounded focus:ring-accent-primary"
                    />
                    <span className="text-xs font-mono font-bold text-accent-tertiary">
                      FREE_MODE
                    </span>
                  </motion.label>
                </div>
              </motion.div>

              {/* Condition */}
              <motion.div variants={formFieldVariants} custom={2}>
                <label className="floating-label">
                  <Tag className="absolute left-2 top-2.5 w-4 h-4" />
                  CONDITION_STATUS
                </label>
                <select
                  name="condition"
                  value={formData.condition}
                  onChange={handleChange}
                  required
                  className="data-field pt-6 appearance-none"
                >
                  <option value="New">NEW</option>
                  <option value="Like New">LIKE_NEW</option>
                  <option value="Used">USED</option>
                </select>
              </motion.div>

              {/* Contact Info */}
              <motion.div variants={formFieldVariants} custom={3}>
                <label className="floating-label">
                  <Phone className="absolute left-2 top-2.5 w-4 h-4" />
                  CONTACT_PROTOCOL
                </label>
                <input
                  type="text"
                  name="contactInfo"
                  value={formData.contactInfo}
                  onChange={handleChange}
                  required
                  placeholder="phone@email.com"
                  className="data-field pt-6"
                />
              </motion.div>

              {/* Submit Button */}
              <motion.div variants={formFieldVariants} custom={4}>
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="cyber-button w-full"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      />
                      PROCESSING...
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4" />
                      EXECUTE_TRANSACTION
                    </>
                  )}
                </motion.button>
              </motion.div>
            </form>

            {/* Status Indicator */}
            <motion.div 
              className="mt-6 pt-6 border-t border-dark-border/50"
              variants={formFieldVariants}
              custom={5}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-tech text-dark-muted">SYSTEM_STATUS</span>
                <motion.div
                  className="flex items-center gap-2"
                  animate={{
                    opacity: [1, 0.5, 1]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity
                  }}
                >
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-xs font-tech text-green-500">ONLINE</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default SellItemForm;
