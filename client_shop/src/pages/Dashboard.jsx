import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { 
  FiLogOut, 
  FiPackage, 
  FiTrendingUp, 
  FiTrendingDown, 
  FiBarChart2,
  FiShoppingBag,
  FiDollarSign,
  FiCalendar,
  FiChevronRight,
  FiHelpCircle,
  FiMail,
  FiPhone,
  FiMapPin,
  FiFacebook,
  FiTwitter,
  FiInstagram,
  FiLinkedin,
  FiShield,
  FiClock,
  FiGlobe,
  FiUsers,
  FiActivity,
  FiPercent,
  FiRefreshCw
} from 'react-icons/fi';
import { 
  MdInventory,
  MdOutlineDashboard,
  MdStorefront,
  MdPayment,
  MdSupportAgent,
  MdAttachMoney,
  MdLocalShipping,
  MdInventory2,
  MdAnalytics
} from 'react-icons/md';
import { TbChartArcs } from 'react-icons/tb';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  // Card styling constants - Use gradients sparingly for emphasis
  const cardStyle = {
    primary: "bg-white shadow-lg", // Most cards
    accent: "bg-gradient-to-br from-indigo-500 to-purple-600", // Key highlights only
    subtle: "bg-gray-50 border border-gray-200" // Background cards
  };

  // Group icons by category for visual consistency
  const getActivityIcon = (type) => {
    const iconMap = {
      in: { icon: FiTrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
      out: { icon: FiTrendingDown, color: 'text-red-600', bg: 'bg-red-50' },
      add: { icon: FiPackage, color: 'text-blue-600', bg: 'bg-blue-50' },
      order: { icon: MdLocalShipping, color: 'text-purple-600', bg: 'bg-purple-50' },
      alert: { icon: FiHelpCircle, color: 'text-yellow-600', bg: 'bg-yellow-50' },
      return: { icon: FiRefreshCw, color: 'text-orange-600', bg: 'bg-orange-50' }
    };
    return iconMap[type] || { icon: FiActivity, color: 'text-gray-600', bg: 'bg-gray-50' };
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { 
      title: 'Products', 
      path: '/products', 
      icon: <FiPackage className="text-3xl" />,
      color: 'from-blue-500 to-cyan-500',
      description: 'Manage product inventory'
    },
    { 
      title: 'Stock In', 
      path: '/stock-in', 
      icon: <FiTrendingUp className="text-3xl" />,
      color: 'from-green-500 to-emerald-500',
      description: 'Add incoming stock'
    },
    { 
      title: 'Stock Out', 
      path: '/stock-out', 
      icon: <FiTrendingDown className="text-3xl" />,
      color: 'from-orange-500 to-amber-500',
      description: 'Track outgoing stock'
    },
    { 
      title: 'Reports', 
      path: '/reports', 
      icon: <FiBarChart2 className="text-3xl" />,
      color: 'from-purple-500 to-pink-500',
      description: 'View analytics & reports'
    }
  ];

  const mainStats = [
    { 
      title: 'Total Products', 
      value: '245', 
      change: '+12%', 
      icon: <FiPackage />,
      color: 'bg-gradient-to-br from-blue-500 to-blue-600',
      trend: 'up',
      description: 'Active products in inventory'
    },
    { 
      title: 'Stock In (Today)', 
      value: '45', 
      change: '+8%', 
      icon: <FiTrendingUp />,
      color: 'bg-gradient-to-br from-green-500 to-emerald-600',
      trend: 'up',
      description: 'Items received today'
    },
    { 
      title: 'Stock Out (Today)', 
      value: '23', 
      change: '-3%', 
      icon: <FiTrendingDown />,
      color: 'bg-gradient-to-br from-orange-500 to-amber-600',
      trend: 'down',
      description: 'Items sold today'
    },
    { 
      title: 'Total Value', 
      value: '$12,450', 
      change: '+15%', 
      icon: <FiDollarSign />,
      color: 'bg-gradient-to-br from-purple-500 to-purple-600',
      trend: 'up',
      description: 'Total inventory value'
    }
  ];

  const secondaryStats = [
    { 
      title: 'Low Stock', 
      value: '12', 
      change: '+2', 
      icon: <FiActivity />,
      color: 'from-red-500 to-pink-600',
      trend: 'up',
      bgColor: 'bg-gradient-to-br',
      urgent: true
    },
    { 
      title: 'Monthly Sales', 
      value: '$8,240', 
      change: '+18%', 
      icon: <MdAttachMoney />,
      color: 'from-teal-500 to-cyan-600',
      trend: 'up',
      bgColor: 'bg-gradient-to-br'
    },
    { 
      title: 'Pending Orders', 
      value: '7', 
      change: '-3', 
      icon: <MdLocalShipping />,
      color: 'from-yellow-500 to-orange-500',
      trend: 'down',
      bgColor: 'bg-gradient-to-br'
    },
    { 
      title: 'Profit Margin', 
      value: '32%', 
      change: '+4%', 
      icon: <FiPercent />,
      color: 'from-indigo-500 to-purple-600',
      trend: 'up',
      bgColor: 'bg-gradient-to-br'
    }
  ];

  const recentActivities = [
    { id: 1, action: 'Stock added', item: 'iPhone 14 Pro', time: '10 min ago', type: 'in', quantity: 15 },
    { id: 2, action: 'Stock sold', item: 'Samsung Galaxy S23', time: '25 min ago', type: 'out', quantity: 3 },
    { id: 3, action: 'New product added', item: 'MacBook Air M2', time: '1 hour ago', type: 'add', quantity: 8 },
    { id: 4, action: 'Low stock alert', item: 'AirPods Pro', time: '2 hours ago', type: 'alert', quantity: 2 },
    { id: 5, action: 'Order processed', item: 'iPad Pro 12.9"', time: '3 hours ago', type: 'order', quantity: 5 },
    { id: 6, action: 'Return processed', item: 'Sony Headphones', time: '4 hours ago', type: 'return', quantity: 1 },
  ];

  const topProducts = [
    { id: 1, name: 'iPhone 14 Pro', category: 'Electronics', sales: 45, revenue: '$45,000', trend: 'up' },
    { id: 2, name: 'Nike Air Max', category: 'Footwear', sales: 38, revenue: '$15,200', trend: 'up' },
    { id: 3, name: 'MacBook Air M2', category: 'Computers', sales: 22, revenue: '$24,200', trend: 'steady' },
    { id: 4, name: 'Samsung TV 55"', category: 'Home Appliances', sales: 18, revenue: '$16,200', trend: 'up' },
    { id: 5, name: 'Kitchen Mixer', category: 'Home Appliances', sales: 15, revenue: '$4,500', trend: 'steady' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  const cardVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.4
      }
    },
    hover: {
      scale: 1.05,
      boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.15)",
      transition: {
        duration: 0.2
      }
    }
  };

  const footerLinks = {
    shop: [
      { name: 'Products', link: '/products' },
      { name: 'Categories', link: '/categories' },
      { name: 'Brands', link: '/brands' },
      { name: 'Suppliers', link: '/suppliers' }
    ],
    management: [
      { name: 'Stock In', link: '/stock-in' },
      { name: 'Stock Out', link: '/stock-out' },
      { name: 'Inventory', link: '/inventory' },
      { name: 'Orders', link: '/orders' }
    ],
    support: [
      { name: 'Help Center', link: '/help' },
      { name: 'Documentation', link: '/docs' },
      { name: 'Contact Us', link: '/contact' },
      { name: 'Privacy Policy', link: '/privacy' }
    ]
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col"
    >
      {/* Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 shadow-xl"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <MdStorefront className="text-4xl text-white" />
              </motion.div>
              <div>
                <h1 className="text-3xl font-bold text-white tracking-tight">BERWA SHOP</h1>
                <p className="text-indigo-100 text-sm">Inventory Management System</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                  {user?.userName?.charAt(0) || 'U'}
                </div>
                <div>
                  <p className="text-white font-medium text-sm">Welcome back,</p>
                  <p className="text-white font-bold">{user?.userName || 'User'}</p>
                </div>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="flex items-center gap-2 bg-white text-indigo-600 font-semibold px-6 py-3 rounded-xl hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl"
              >
                <FiLogOut />
                Logout
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content Area - Divided into two rows */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* ROW 1: Overview Section */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mb-8"
        >
          {/* Welcome Section */}
          <motion.div variants={itemVariants} className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <MdOutlineDashboard className="text-3xl text-indigo-600" />
                <h2 className="text-3xl font-bold text-gray-800">Dashboard Overview</h2>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-white text-indigo-600 font-medium px-4 py-2 rounded-lg hover:bg-gray-50 transition-all shadow"
              >
                <FiRefreshCw />
                Refresh Data
              </motion.button>
            </div>
            <p className="text-gray-600">
              Welcome back, {user?.userName || 'User'}! Here's what's happening with your store today.
            </p>
          </motion.div>

          {/* Main Stats Grid - Mobile-specific layouts, adjust gap based on screen size */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8"
          >
            {mainStats.map((stat, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover="hover"
                className={`${stat.color} rounded-2xl p-6 text-white shadow-xl`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-sm font-medium opacity-90">{stat.title}</p>
                    <p className="text-3xl font-bold mt-2">{stat.value}</p>
                    <p className="text-sm opacity-80 mt-1">{stat.description}</p>
                  </div>
                  <div className="p-3 bg-white/20 rounded-xl">
                    {stat.icon}
                  </div>
                </div>
                <div className={`flex items-center gap-2 text-sm ${stat.trend === 'up' ? 'text-green-200' : 'text-red-200'}`}>
                  <span>{stat.change}</span>
                  <span>from yesterday</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Menu Grid - Mobile-specific layouts */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          >
            {menuItems.map((item, index) => (
              <motion.div
                key={item.path}
                variants={cardVariants}
                whileHover="hover"
                onClick={() => navigate(item.path)}
                className="group bg-white rounded-2xl p-6 cursor-pointer shadow-lg hover:shadow-2xl transition-all border border-gray-100"
              >
                <div className={`mb-4 inline-flex p-4 rounded-xl bg-gradient-to-r ${item.color}`}>
                  <div className="text-white">
                    {item.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{item.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Click to access</span>
                  <FiChevronRight className="text-gray-400 group-hover:text-indigo-600 group-hover:translate-x-2 transition-transform" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Divider between rows */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.3 }}
          className="border-t border-gray-200 my-8"
        />

        {/* ROW 2: Detailed Analytics & Activities */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Secondary Stats */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <TbChartArcs className="text-indigo-600" />
                Performance Metrics
              </h3>
              <select className="bg-white border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Last quarter</option>
              </select>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {secondaryStats.map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className={`${stat.bgColor} ${stat.color} rounded-xl p-6 text-white shadow-lg relative overflow-hidden`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-white/20 rounded-lg">
                      {stat.icon}
                    </div>
                    {stat.urgent && (
                      <span className="text-xs bg-red-500 px-2 py-1 rounded-full">Urgent</span>
                    )}
                  </div>
                  <h4 className="text-sm font-medium opacity-90 mb-1">{stat.title}</h4>
                  <p className="text-2xl font-bold mb-2">{stat.value}</p>
                  <div className={`flex items-center gap-2 text-xs ${stat.trend === 'up' ? 'text-green-200' : 'text-yellow-200'}`}>
                    <span>{stat.change}</span>
                    <span>from last month</span>
                  </div>
                  
                  {/* Add trend visualization */}
                  <div className="flex items-center gap-2 mt-4">
                    <div className="flex-1 h-1 bg-white/30 rounded-full">
                      <motion.div 
                        className="h-full bg-white rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: stat.trend === 'up' ? '75%' : '45%' }}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Two Column Layout for Activities and Top Products - Mobile-specific layouts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-8">
            {/* Recent Activities */}
            <motion.section
              variants={itemVariants}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <FiActivity className="text-indigo-600" />
                  Recent Activities
                </h3>
                <button 
                  onClick={() => navigate('/activities')}
                  className="text-sm text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1"
                >
                  View All
                  <FiChevronRight />
                </button>
              </div>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <motion.div
                    key={activity.id}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition group"
                  >
                    {(() => {
                      const iconInfo = getActivityIcon(activity.type);
                      return (
                        <div className={`p-3 rounded-lg ${iconInfo.bg}`}>
                          <iconInfo.icon className={`${iconInfo.color}`} />
                        </div>
                      );
                    })()}
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-gray-800">{activity.action}</p>
                        <span className="text-xs px-2 py-1 bg-gray-100 rounded-full">
                          {activity.quantity} items
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{activity.item}</p>
                    </div>
                    <span className="text-sm text-gray-500">{activity.time}</span>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Top Products */}
            <motion.section
              variants={itemVariants}
              className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <MdAnalytics className="text-white" />
                  Top Products
                </h3>
                <select className="bg-white/20 backdrop-blur-sm text-white rounded-lg px-3 py-1 text-sm focus:outline-none">
                  <option>This Month</option>
                  <option>Last Month</option>
                  <option>This Quarter</option>
                </select>
              </div>
              
              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    whileHover={{ x: 5 }}
                    className="flex items-center justify-between p-4 bg-white/10 rounded-xl hover:bg-white/15 transition"
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-lg font-bold text-white/70">#{index + 1}</div>
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-white/70">{product.category}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{product.sales} sold</p>
                      <p className="text-sm text-white/80">{product.revenue}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm opacity-90">Quick Actions</p>
                    <p className="font-medium">Generate sales report</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate('/reports/sales')}
                    className="text-sm bg-white text-indigo-600 hover:bg-gray-100 font-medium px-4 py-2 rounded-lg transition"
                  >
                    Generate
                  </motion.button>
                </div>
              </div>
            </motion.section>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <MdStorefront className="text-3xl text-indigo-400" />
                <h2 className="text-2xl font-bold">BERWA SHOP</h2>
              </div>
              <p className="text-gray-400 mb-4">
                Professional inventory management solution for modern businesses. 
                Streamline your operations with our comprehensive system.
              </p>
              <div className="flex gap-4">
                <motion.a
                  whileHover={{ y: -3 }}
                  href="#"
                  className="p-2 bg-gray-800 hover:bg-indigo-600 rounded-lg transition"
                >
                  <FiFacebook className="text-lg" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -3 }}
                  href="#"
                  className="p-2 bg-gray-800 hover:bg-blue-500 rounded-lg transition"
                >
                  <FiTwitter className="text-lg" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -3 }}
                  href="#"
                  className="p-2 bg-gray-800 hover:bg-pink-600 rounded-lg transition"
                >
                  <FiInstagram className="text-lg" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -3 }}
                  href="#"
                  className="p-2 bg-gray-800 hover:bg-blue-700 rounded-lg transition"
                >
                  <FiLinkedin className="text-lg" />
                </motion.a>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-lg font-bold mb-4 text-white">Shop Management</h3>
              <ul className="space-y-3">
                {footerLinks.shop.map((link) => (
                  <motion.li
                    key={link.name}
                    whileHover={{ x: 5 }}
                  >
                    <a 
                      href={link.link} 
                      className="text-gray-400 hover:text-white flex items-center gap-2 transition"
                    >
                      <FiChevronRight className="text-xs" />
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Stock Management */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="text-lg font-bold mb-4 text-white">Stock Management</h3>
              <ul className="space-y-3">
                {footerLinks.management.map((link) => (
                  <motion.li
                    key={link.name}
                    whileHover={{ x: 5 }}
                  >
                    <a 
                      href={link.link} 
                      className="text-gray-400 hover:text-white flex items-center gap-2 transition"
                    >
                      <FiChevronRight className="text-xs" />
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Contact & Support */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h3 className="text-lg font-bold mb-4 text-white">Contact & Support</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-400">
                  <FiMapPin className="text-indigo-400" />
                  <span>Kigali, Rwanda</span>
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <FiMail className="text-indigo-400" />
                  <span>support@berwashop.com</span>
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <FiPhone className="text-indigo-400" />
                  <span>+250 788 123 456</span>
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <FiClock className="text-indigo-400" />
                  <span>Mon - Fri: 8:00 - 18:00</span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5 }}
            className="border-t border-gray-700 my-8"
          />

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex items-center gap-4 text-gray-400 text-sm"
            >
              <div className="flex items-center gap-2">
                <FiShield className="text-green-400" />
                <span>Secure & Encrypted</span>
              </div>
              <div className="flex items-center gap-2">
                <FiGlobe className="text-blue-400" />
                <span>Always Online</span>
              </div>
              <div className="flex items-center gap-2">
                <MdSupportAgent className="text-purple-400" />
                <span>24/7 Support</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-6"
            >
              {footerLinks.support.map((link) => (
                <a
                  key={link.name}
                  href={link.link}
                  className="text-gray-400 hover:text-white text-sm transition"
                >
                  {link.name}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-center mt-8 pt-6 border-t border-gray-800"
          >
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} BERWA SHOP Inventory Management System. All rights reserved.
            </p>
            <p className="text-gray-600 text-xs mt-2">
              Designed with ❤️ for efficient business management
            </p>
          </motion.div>
        </div>
      </footer>
    </motion.div>
  );
};

export default Dashboard;