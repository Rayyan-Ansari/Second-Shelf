import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Package, Filter, Zap, Grid3X3 } from 'lucide-react';
import SellItemForm from '../components/SellItemForm';
import ItemCard from '../components/ItemCard';
import { itemAPI } from '../services/api';
import toast from 'react-hot-toast';

const HomePage = () => {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCondition, setSelectedCondition] = useState('all');
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    fetchItems();
    // Trigger entrance animation after component mounts
    setTimeout(() => setIsInitialized(true), 100);
  }, []);

  useEffect(() => {
    filterItems();
  }, [items, searchTerm, selectedCondition]);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const data = await itemAPI.getItems();
      setItems(data);
    } catch (error) {
      console.error('Error fetching items:', error);
      toast.error('SYSTEM_ERROR: Failed to load items');
    } finally {
      setLoading(false);
    }
  };

  const filterItems = () => {
    let filtered = items;

    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.contactInfo.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCondition !== 'all') {
      filtered = filtered.filter(item => item.condition === selectedCondition);
    }

    setFilteredItems(filtered);
  };

  const handleItemAdded = () => {
    fetchItems();
  };

  const handleItemSold = (itemId) => {
    setItems(prev => prev.filter(item => item._id !== itemId));
    toast.success('ITEM_STATUS: Marked as sold');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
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
        cubicBezier: [0.34, 1.56, 0.64, 1]
      }
    }
  };

  const headerVariants = {
    hidden: { 
      opacity: 0, 
      y: -100,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        cubicBezier: [0.34, 1.56, 0.64, 1]
      }
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-accent-primary/20 to-accent-secondary/20 blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{ top: '10%', left: '10%' }}
        />
        <motion.div
          className="absolute w-64 h-64 rounded-full bg-gradient-to-r from-accent-tertiary/20 to-neon-cyan/20 blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{ bottom: '20%', right: '15%' }}
        />
      </div>

      {/* Header */}
      <motion.header 
        className="relative z-40 glass-card border-b border-dark-border/50"
        variants={headerVariants}
        initial="hidden"
        animate={isInitialized ? "visible" : "hidden"}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <motion.div 
              className="flex items-center gap-4"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-primary to-accent-secondary rounded-lg flex items-center justify-center shadow-neon-orange">
                  <Package className="w-7 h-7 text-white" />
                </div>
                <motion.div
                  className="absolute inset-0 rounded-lg"
                  animate={{
                    boxShadow: [
                      "0 0 20px rgba(255, 107, 53, 0.5)",
                      "0 0 40px rgba(255, 107, 53, 0.8)",
                      "0 0 20px rgba(255, 107, 53, 0.5)"
                    ]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </div>
              <div>
                <h1 className="text-4xl font-display neon-text tracking-wider">
                  SECOND SHELF
                </h1>
                <p className="text-xs font-tech text-dark-muted tracking-widest uppercase">
                  Campus Classifieds System v2.0
                </p>
              </div>
            </motion.div>
            
            <motion.button
              onClick={() => setIsFormOpen(true)}
              className="cyber-button flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Zap className="w-4 h-4" />
              LIST ITEM
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <motion.div 
          className="mb-8 space-y-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-dark-muted" />
              <input
                type="text"
                placeholder="SEARCH_ITEMS..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="data-field pl-12"
              />
            </div>

            {/* Condition Filter */}
            <div className="relative lg:w-64">
              <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-dark-muted" />
              <select
                value={selectedCondition}
                onChange={(e) => setSelectedCondition(e.target.value)}
                className="data-field pl-12 appearance-none bg-dark-bg/50"
              >
                <option value="all">ALL_CONDITIONS</option>
                <option value="New">NEW</option>
                <option value="Like New">LIKE_NEW</option>
                <option value="Used">USED</option>
              </select>
            </div>
          </div>

          {/* Results Count */}
          <motion.div 
            className="flex items-center justify-between"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <div className="flex items-center gap-3">
              <Grid3X3 className="w-5 h-5 text-accent-tertiary" />
              <p className="font-tech text-sm text-dark-muted">
                <span className="text-accent-primary font-bold">{filteredItems.length}</span> ITEMS_DETECTED
              </p>
            </div>
            {(searchTerm || selectedCondition !== 'all') && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCondition('all');
                }}
                className="text-xs font-tech text-accent-tertiary hover:text-accent-primary transition-colors"
              >
                [CLEAR_FILTERS]
              </button>
            )}
          </motion.div>
        </motion.div>

        {/* Items Grid */}
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {[...Array(8)].map((_, index) => (
                <motion.div
                  key={index}
                  className="glass-card rounded-xl p-6"
                  animate={{
                    opacity: [0.3, 0.7, 0.3],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: index * 0.1
                  }}
                >
                  <div className="h-4 bg-dark-border/50 rounded w-3/4 mb-4"></div>
                  <div className="h-4 bg-dark-border/50 rounded w-1/2 mb-3"></div>
                  <div className="h-4 bg-dark-border/50 rounded w-1/3 mb-3"></div>
                  <div className="h-4 bg-dark-border/50 rounded w-2/3 mb-4"></div>
                  <div className="h-10 bg-dark-border/50 rounded"></div>
                </motion.div>
              ))}
            </motion.div>
          ) : filteredItems.length === 0 ? (
            <motion.div
              key="empty"
              className="text-center py-20"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <motion.div
                className="w-24 h-24 mx-auto mb-6 relative"
                animate={{
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <div className="w-full h-full bg-gradient-to-r from-accent-primary/20 to-accent-secondary/20 rounded-2xl flex items-center justify-center border border-dark-border/50">
                  <Package className="w-12 h-12 text-dark-muted" />
                </div>
              </motion.div>
              <h3 className="text-2xl font-display text-dark-text mb-3">
                {searchTerm || selectedCondition !== 'all' ? 'NO_ITEMS_FOUND' : 'SYSTEM_READY'}
              </h3>
              <p className="text-dark-muted mb-8 font-tech">
                {searchTerm || selectedCondition !== 'all' 
                  ? 'ADJUST_SEARCH_PARAMETERS' 
                  : 'INITIALIZE_FIRST_ITEM'}
              </p>
              {!searchTerm && selectedCondition === 'all' && (
                <motion.button
                  onClick={() => setIsFormOpen(true)}
                  className="cyber-button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Plus className="w-4 h-4" />
                  INITIALIZE
                </motion.button>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="items"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <AnimatePresence>
                {filteredItems.map((item, index) => (
                  <motion.div
                    key={item._id}
                    variants={itemVariants}
                    layout
                    exit={{
                      opacity: 0,
                      scale: 0.8,
                      rotateX: 10,
                      transition: { duration: 0.3 }
                    }}
                  >
                    <ItemCard 
                      item={item} 
                      onItemSold={handleItemSold}
                      index={index}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Sell Item Form Modal */}
      <SellItemForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onItemAdded={handleItemAdded}
      />
    </div>
  );
};

export default HomePage;
