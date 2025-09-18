import React, { useState } from 'react';
import { ShoppingCart, Plus, Package, TrendingUp, DollarSign, Users, ExternalLink, Settings, Zap, Star } from 'lucide-react';

const EcommerceIntegration: React.FC = () => {
  const [selectedStore, setSelectedStore] = useState<number | null>(null);
  const [showConnectModal, setShowConnectModal] = useState(false);

  const connectedStores = [
    {
      id: 1,
      name: 'Main Shopify Store',
      platform: 'shopify',
      url: 'mystore.shopify.com',
      status: 'connected',
      products: 156,
      orders: 89,
      revenue: '$12,450',
      lastSync: '2 minutes ago'
    },
    {
      id: 2,
      name: 'Amazon Storefront',
      platform: 'amazon',
      url: 'amazon.com/stores/mystore',
      status: 'connected',
      products: 234,
      orders: 145,
      revenue: '$8,920',
      lastSync: '5 minutes ago'
    },
    {
      id: 3,
      name: 'WooCommerce Site',
      platform: 'woocommerce',
      url: 'mywebsite.com',
      status: 'error',
      products: 78,
      orders: 23,
      revenue: '$3,210',
      lastSync: '2 hours ago'
    }
  ];

  const socialCommercePosts = [
    {
      id: 1,
      product: 'Wireless Headphones Pro',
      platform: 'instagram',
      engagement: '2.4K likes, 89 comments',
      sales: 23,
      revenue: '$2,300',
      image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 2,
      product: 'Smart Fitness Watch',
      platform: 'facebook',
      engagement: '1.8K likes, 156 comments',
      sales: 34,
      revenue: '$6,800',
      image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 3,
      product: 'Eco-Friendly Water Bottle',
      platform: 'linkedin',
      engagement: '890 likes, 45 comments',
      sales: 12,
      revenue: '$360',
      image: 'https://images.pexels.com/photos/3735747/pexels-photo-3735747.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const ecommercePlatforms = [
    {
      id: 'shopify',
      name: 'Shopify',
      description: 'Connect your Shopify store to showcase products',
      logo: '🛍️',
      features: ['Product catalog sync', 'Order tracking', 'Inventory updates']
    },
    {
      id: 'woocommerce',
      name: 'WooCommerce',
      description: 'Integrate with your WordPress WooCommerce store',
      logo: '🛒',
      features: ['Product sync', 'Sales tracking', 'Customer data']
    },
    {
      id: 'amazon',
      name: 'Amazon',
      description: 'Promote your Amazon products on social media',
      logo: '📦',
      features: ['Product listings', 'Review integration', 'Sales analytics']
    },
    {
      id: 'etsy',
      name: 'Etsy',
      description: 'Showcase your handmade products from Etsy',
      logo: '🎨',
      features: ['Product showcase', 'Order notifications', 'Review display']
    }
  ];

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'shopify': return 'bg-green-500';
      case 'amazon': return 'bg-orange-500';
      case 'woocommerce': return 'bg-purple-500';
      case 'etsy': return 'bg-orange-600';
      case 'facebook': return 'bg-blue-500';
      case 'instagram': return 'bg-gradient-to-r from-purple-500 to-pink-500';
      case 'linkedin': return 'bg-blue-600';
      default: return 'bg-gray-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected': return 'bg-green-100 text-green-800';
      case 'error': return 'bg-red-100 text-red-800';
      case 'syncing': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">E-commerce Integration</h2>
          <p className="text-gray-600">Connect your online stores and boost sales through social media</p>
        </div>
        <button
          onClick={() => setShowConnectModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Connect Store</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <div className="text-2xl font-bold text-gray-900">$24,580</div>
            <DollarSign className="w-6 h-6 text-green-600" />
          </div>
          <div className="text-gray-600">Total Revenue</div>
          <div className="text-green-600 text-sm">+18% this month</div>
        </div>
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <div className="text-2xl font-bold text-gray-900">468</div>
            <Package className="w-6 h-6 text-blue-600" />
          </div>
          <div className="text-gray-600">Products Synced</div>
          <div className="text-green-600 text-sm">3 stores connected</div>
        </div>
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <div className="text-2xl font-bold text-gray-900">257</div>
            <ShoppingCart className="w-6 h-6 text-purple-600" />
          </div>
          <div className="text-gray-600">Social Sales</div>
          <div className="text-green-600 text-sm">+25% conversion</div>
        </div>
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <div className="text-2xl font-bold text-gray-900">4.8</div>
            <Star className="w-6 h-6 text-yellow-500" />
          </div>
          <div className="text-gray-600">Avg Rating</div>
          <div className="text-green-600 text-sm">1,234 reviews</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Connected Stores */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Connected Stores</h3>
          <div className="space-y-4">
            {connectedStores.map((store) => (
              <div key={store.id} className="border border-gray-100 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start space-x-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getPlatformColor(store.platform)}`}>
                      <ShoppingCart className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{store.name}</h4>
                      <p className="text-sm text-gray-500 mb-2">{store.url}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>{store.products} products</span>
                        <span>{store.orders} orders</span>
                        <span className="font-semibold text-green-600">{store.revenue}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(store.status)}`}>
                      {store.status}
                    </span>
                    <button className="p-1 hover:bg-gray-100 rounded">
                      <Settings className="w-4 h-4 text-gray-500" />
                    </button>
                    <button className="p-1 hover:bg-gray-100 rounded">
                      <ExternalLink className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                </div>
                <div className="text-xs text-gray-500">
                  Last sync: {store.lastSync}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center space-x-3 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                <Zap className="w-5 h-5 text-blue-600" />
                <span className="text-blue-700 font-medium">Create Product Post</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <span className="text-green-700 font-medium">Promote Best Sellers</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
                <Users className="w-5 h-5 text-purple-600" />
                <span className="text-purple-700 font-medium">Share Customer Reviews</span>
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-lg p-6">
            <h3 className="font-semibold text-gray-900 mb-2">🚀 Social Commerce</h3>
            <p className="text-sm text-gray-600 mb-4">
              Turn your social media posts into a sales channel with integrated shopping features.
            </p>
            <button className="w-full bg-orange-600 hover:bg-orange-700 text-white py-2 px-4 rounded-lg text-sm transition-colors">
              Enable Social Shopping
            </button>
          </div>
        </div>
      </div>

      {/* Social Commerce Performance */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Social Commerce Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {socialCommercePosts.map((post) => (
            <div key={post.id} className="border border-gray-100 rounded-lg p-4">
              <div className="aspect-square bg-gray-200 rounded-lg mb-3 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.product}
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="font-medium text-gray-900 mb-2">{post.product}</h4>
              <div className="flex items-center space-x-2 mb-2">
                <div className={`w-4 h-4 rounded ${getPlatformColor(post.platform)}`} />
                <span className="text-sm text-gray-500 capitalize">{post.platform}</span>
              </div>
              <p className="text-sm text-gray-600 mb-2">{post.engagement}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-900">{post.sales} sales</span>
                <span className="text-sm font-semibold text-green-600">{post.revenue}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Connect Store Modal */}
      {showConnectModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">Connect E-commerce Store</h3>
              <button
                onClick={() => setShowConnectModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                ×
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ecommercePlatforms.map((platform) => (
                <div key={platform.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 hover:bg-blue-50 transition-all cursor-pointer">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="text-2xl">{platform.logo}</div>
                    <div>
                      <h4 className="font-medium text-gray-900">{platform.name}</h4>
                      <p className="text-sm text-gray-500">{platform.description}</p>
                    </div>
                  </div>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {platform.features.map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <span className="w-1 h-1 bg-blue-500 rounded-full mr-2"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button className="w-full mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    Connect {platform.name}
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <button
                onClick={() => setShowConnectModal(false)}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EcommerceIntegration;