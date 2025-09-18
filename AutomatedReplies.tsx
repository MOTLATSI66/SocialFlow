import React, { useState } from 'react';
import { MessageCircle, Plus, Edit3, Trash2, Play, Pause, Clock, Target, Zap, Settings } from 'lucide-react';

const AutomatedReplies: React.FC = () => {
  const [selectedRule, setSelectedRule] = useState<number | null>(null);
  const [showRuleBuilder, setShowRuleBuilder] = useState(false);

  const replyRules = [
    {
      id: 1,
      name: 'Thank You for Comments',
      trigger: 'comment_received',
      platforms: ['facebook', 'instagram'],
      status: 'active',
      condition: 'All comments',
      response: 'Thank you for your comment! We appreciate your engagement. 😊',
      triggered: 234,
      lastTriggered: '2 hours ago'
    },
    {
      id: 2,
      name: 'Welcome New Followers',
      trigger: 'new_follower',
      platforms: ['instagram', 'linkedin'],
      status: 'active',
      condition: 'New followers',
      response: 'Welcome to our community! Thanks for following us. Check out our latest posts for valuable insights! 🎉',
      triggered: 89,
      lastTriggered: '1 hour ago'
    },
    {
      id: 3,
      name: 'Mention Response',
      trigger: 'mention',
      platforms: ['facebook', 'linkedin'],
      status: 'paused',
      condition: 'Brand mentions',
      response: 'Thanks for mentioning us! We\'re glad to be part of your conversation. 💙',
      triggered: 45,
      lastTriggered: '1 day ago'
    },
    {
      id: 4,
      name: 'DM Auto-Reply',
      trigger: 'direct_message',
      platforms: ['instagram'],
      status: 'active',
      condition: 'First-time DMs',
      response: 'Hi there! Thanks for reaching out. We typically respond within 2-4 hours during business hours. For urgent matters, please email us at support@company.com',
      triggered: 156,
      lastTriggered: '30 minutes ago'
    }
  ];

  const triggerTypes = [
    { id: 'comment_received', name: 'New Comment', icon: MessageCircle },
    { id: 'new_follower', name: 'New Follower', icon: Target },
    { id: 'mention', name: 'Brand Mention', icon: Zap },
    { id: 'direct_message', name: 'Direct Message', icon: MessageCircle },
    { id: 'story_mention', name: 'Story Mention', icon: Target },
    { id: 'hashtag_use', name: 'Hashtag Usage', icon: Zap }
  ];

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'facebook': return 'bg-blue-500';
      case 'linkedin': return 'bg-blue-600';
      case 'instagram': return 'bg-gradient-to-r from-purple-500 to-pink-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTriggerIcon = (trigger: string) => {
    const triggerType = triggerTypes.find(t => t.id === trigger);
    return triggerType ? triggerType.icon : MessageCircle;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Automated Replies</h2>
          <p className="text-gray-600">Set up intelligent auto-responses for comments, messages, and mentions</p>
        </div>
        <button
          onClick={() => setShowRuleBuilder(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Create Rule</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="text-2xl font-bold text-gray-900">4</div>
          <div className="text-gray-600">Active Rules</div>
          <div className="text-green-600 text-sm">3 running now</div>
        </div>
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="text-2xl font-bold text-gray-900">524</div>
          <div className="text-gray-600">Auto Replies Sent</div>
          <div className="text-green-600 text-sm">+15% this week</div>
        </div>
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="text-2xl font-bold text-gray-900">2.3s</div>
          <div className="text-gray-600">Avg Response Time</div>
          <div className="text-green-600 text-sm">98% faster</div>
        </div>
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="text-2xl font-bold text-gray-900">94%</div>
          <div className="text-gray-600">Customer Satisfaction</div>
          <div className="text-green-600 text-sm">+8% improvement</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Reply Rules */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Reply Rules</h3>
          <div className="space-y-4">
            {replyRules.map((rule) => {
              const TriggerIcon = getTriggerIcon(rule.trigger);
              return (
                <div key={rule.id} className="border border-gray-100 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <TriggerIcon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{rule.name}</h4>
                        <p className="text-sm text-gray-500 mb-2">{rule.condition}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex space-x-1">
                            {rule.platforms.map((platform) => (
                              <div
                                key={platform}
                                className={`w-3 h-3 rounded ${getPlatformColor(platform)}`}
                                title={platform}
                              />
                            ))}
                          </div>
                          <span>{rule.triggered} triggered</span>
                          <span>Last: {rule.lastTriggered}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(rule.status)}`}>
                        {rule.status}
                      </span>
                      <div className="flex space-x-1">
                        <button className="p-1 hover:bg-gray-100 rounded">
                          <Edit3 className="w-4 h-4 text-gray-500" />
                        </button>
                        <button className="p-1 hover:bg-gray-100 rounded">
                          {rule.status === 'active' ? (
                            <Pause className="w-4 h-4 text-gray-500" />
                          ) : (
                            <Play className="w-4 h-4 text-green-500" />
                          )}
                        </button>
                        <button className="p-1 hover:bg-gray-100 rounded">
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-sm text-gray-700 italic">"{rule.response}"</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Trigger Types & Settings */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Available Triggers</h3>
            <div className="space-y-3">
              {triggerTypes.map((trigger) => {
                const Icon = trigger.icon;
                return (
                  <div key={trigger.id} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg">
                    <Icon className="w-5 h-5 text-gray-500" />
                    <span className="text-sm text-gray-700">{trigger.name}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Settings</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Global Auto-Reply</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Smart Delays</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Business Hours Only</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-lg p-6">
            <h3 className="font-semibold text-gray-900 mb-2">⚡ Smart AI Responses</h3>
            <p className="text-sm text-gray-600 mb-4">
              Our AI analyzes context and sentiment to provide more natural, personalized auto-replies.
            </p>
            <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg text-sm transition-colors">
              Upgrade to AI Replies
            </button>
          </div>
        </div>
      </div>

      {/* Rule Builder Modal */}
      {showRuleBuilder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">Create Auto-Reply Rule</h3>
              <button
                onClick={() => setShowRuleBuilder(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                ×
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Rule Name</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., Thank You for Comments"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Trigger</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500">
                  <option>New Comment</option>
                  <option>New Follower</option>
                  <option>Brand Mention</option>
                  <option>Direct Message</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Platforms</label>
                <div className="flex space-x-3">
                  {['facebook', 'instagram', 'linkedin'].map((platform) => (
                    <label key={platform} className="flex items-center">
                      <input type="checkbox" className="mr-2" />
                      <span className="text-sm capitalize">{platform}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Auto-Reply Message</label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 resize-none"
                  rows={4}
                  placeholder="Enter your automated response message..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Conditions (Optional)</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., Only for first-time commenters"
                />
              </div>
            </div>
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowRuleBuilder(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Create Rule
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AutomatedReplies;