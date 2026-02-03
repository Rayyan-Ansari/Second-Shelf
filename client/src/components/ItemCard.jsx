import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, DollarSign, Tag, Phone, Mail, Check, Zap, AlertTriangle } from 'lucide-react';
import { itemAPI } from '../services/api';
import toast from 'react-hot-toast';

const ItemCard = ({ item, onItemSold, index = 0 }) => {
  const [isMarkingSold, setIsMarkingSold] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleMarkAsSold = async () => {
    setIsMarkingSold(true);
    
    try {
      await itemAPI.markAsSold(item._id);
      toast.success('ITEM_STATUS: Marked as sold');
      if (onItemSold) {
        onItemSold(item._id);
      }
    } catch (error) {
      console.error('Error marking item as sold:', error);
      toast.error(error.response?.data?.message || 'SYSTEM_ERROR: Failed to mark item as sold');
    } finally {
      setIsMarkingSold(false);
    }
  };

  const getConditionClass = (condition) => {
    switch (condition) {
      case 'New':
        return 'condition-new';
      case 'Like New':
        return 'condition-like-new';
      case 'Used':
        return 'condition-used';
      default:
        return 'condition-used';
    }
  };

  const isFree = item.price === 'Free';

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50, 
      rotateX: 10,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        delay: index * 0.1,
        cubicBezier: [0.34, 1.56, 0.64, 1]
      }
    },
    hover: {
      y: -10,
      scale: 1.02,
      transition: {
        duration: 0.3,
        cubicBezier: [0.34, 1.56, 0.64, 1]
      }
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group"
    >
      <div className="glass-card rounded-xl p-6 border border-dark-border/50 tech-border h-full flex flex-col">
        {/* Corner Accent */}
        <motion.div
          className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-br from-accent-primary to-accent-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            clipPath: 'polygon(100% 0, 0 0, 100% 100%)'
          }}
        />
        
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3 flex-1">
            <motion.div
              className="w-10 h-10 bg-gradient-to-r from-accent-primary/20 to-accent-secondary/20 rounded-lg flex items-center justify-center border border-dark-border/50"
              animate={{
                rotate: isHovered ? [0, 10, -10, 0] : 0,
              }}
              transition={{
                duration: 0.5,
                ease: "easeInOut"
              }}
            >
              <Package className="w-5 h-5 text-accent-primary" />
            </motion.div>
            <div className="flex-1 min-w-0">
              <h3 className="font-display text-lg text-dark-text leading-tight truncate group-hover:text-accent-primary transition-colors">
                {item.itemName}
              </h3>
              <p className="text-xs font-tech text-dark-muted tracking-widest uppercase mt-1">
                ITEM_ID: {item._id.slice(-8)}
              </p>
            </div>
          </div>
          
          <motion.div
            className="status-badge status-available"
            animate={{
              scale: isHovered ? 1.1 : 1,
            }}
            transition={{ duration: 0.2 }}
          >
            ACTIVE
          </motion.div>
        </div>

        {/* Price */}
        <div className="flex items-center gap-3 mb-4">
          <DollarSign className="w-4 h-4 text-dark-muted" />
          <div className="flex-1">
            <div className={`price-display ${isFree ? 'price-free' : 'price-paid'}`}>
              {isFree ? 'FREE' : `$${item.price}`}
            </div>
            {isFree && (
              <motion.div
                className="text-xs font-tech text-neon-cyan"
                animate={{
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity
                }}
              >
                NO_COST_REQUIRED
              </motion.div>
            )}
          </div>
        </div>

        {/* Condition */}
        <div className="flex items-center gap-3 mb-4">
          <Tag className="w-4 h-4 text-dark-muted" />
          <div className={`condition-tag ${getConditionClass(item.condition)}`}>
            {item.condition.replace('_', ' ').toUpperCase()}
          </div>
        </div>

        {/* Contact Info */}
        <div className="flex items-center gap-3 mb-6 flex-1">
          {item.contactInfo.includes('@') ? (
            <Mail className="w-4 h-4 text-dark-muted" />
          ) : (
            <Phone className="w-4 h-4 text-dark-muted" />
          )}
          <div className="flex-1 min-w-0">
            <div className="contact-info truncate">
              {item.contactInfo}
            </div>
            <p className="text-xs font-tech text-dark-muted mt-1">
              CONTACT_PROTOCOL
            </p>
          </div>
        </div>

        {/* Action Button */}
        <motion.button
          onClick={handleMarkAsSold}
          disabled={isMarkingSold}
          className="w-full cyber-button bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {isMarkingSold ? (
            <>
              <motion.div
                className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <span className="font-mono text-sm">PROCESSING...</span>
            </>
          ) : (
            <>
              <AlertTriangle className="w-4 h-4" />
              <span className="font-mono text-sm">MARK_SOLD</span>
            </>
          )}
        </motion.button>

        {/* Footer */}
        <div className="mt-4 pt-4 border-t border-dark-border/30">
          <div className="flex items-center justify-between">
            <p className="text-xs font-tech text-dark-muted">
              CREATED: {new Date(item.createdAt).toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric',
                year: '2-digit'
              }).toUpperCase()}
            </p>
            <motion.div
              className="w-2 h-2 bg-green-500 rounded-full"
              animate={{
                opacity: [1, 0.3, 1],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: 2,
                repeat: Infinity
              }}
            />
          </div>
        </div>

        {/* Hover Effect Overlay */}
        <motion.div
          className="absolute inset-0 rounded-xl pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, rgba(255, 107, 53, 0.1) 0%, transparent 50%)',
          }}
          animate={{
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </motion.div>
  );
};

export default ItemCard;
