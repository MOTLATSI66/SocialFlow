import React, { useState } from 'react';
import { X, Image, Zap, Eye, Globe, Sparkles, Wand2 } from 'lucide-react';

import type { UserProfile } from '../lib/supabase';

interface PostComposerProps {
  onClose: () => void;
  userProfile: UserProfile | null;
}

const PostComposer: React.FC<PostComposerProps> = ({ onClose, userProfile }) => {
  const [content, setContent] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['facebook']);
  const [scheduleType, setScheduleType] = useState<'now' | 'schedule' | 'optimal'>('now');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');
  const [activePreview, setActivePreview] = useState('facebook');
  const [isGenerating, setIsGenerating] = useState(false);

  const platforms = [
    { id: 'facebook', name: 'Facebook', color: 'bg-blue-500', limit: 63206 },
    { id: 'linkedin', name: 'LinkedIn', color: 'bg-blue-600', limit: 3000 },
    { id: 'instagram', name: 'Instagram', color: 'bg-gradient-to-r from-purple-500 to-pink-500', limit: 2200 }
  ];

  const togglePlatform = (platformId: string) => {
    setSelectedPlatforms(prev => 
      prev.includes(platformId) 
        ? prev.filter(id => id !== platformId)
        : [...prev, platformId]
    );
  };

  const getCharacterCount = () => {
    const platform = platforms.find(p => p.id === activePreview);
    return platform ? platform.limit - content.length : 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would handle the actual posting/scheduling logic
    alert('Post scheduled successfully!');
    onClose();
  };

  const handleAIGenerate = async () => {
    if (!content.trim()) {
      alert('Please enter some content or ideas first');
      return;
    }

    setIsGenerating(true);
    
    // Simulate AI processing
    setTimeout(() => {
      const aiEnhancedContent = `${content}

✨ AI Enhanced Content:

${getAIEnhancedContent()}

${getRelevantHashtags()}`;
      
      setContent(aiEnhancedContent);
      setIsGenerating(false);
    }, 2000);
  };

  const getAIEnhancedContent = () => {
    if (!userProfile) return "Here's an engaging way to present your idea with compelling storytelling and clear call-to-action.";
    
    if (userProfile.industry === 'Technology & Software') {
      return "🚀 Transform your tech idea into reality! Here's how this innovation can revolutionize workflows and boost productivity. Ready to be part of the future?";
    }
    
    if (userProfile.industry === 'Healthcare & Medical') {
      return "💙 Your health matters! This insight can make a real difference in people's lives. Let's spread awareness and create positive change together.";
    }
    
    return "✨ Turn your vision into impact! Here's why this matters and how you can be part of something meaningful. Join the conversation!";
  };

  const getRelevantHashtags = () => {
    if (!userProfile) return "#inspiration #business #growth #success #community";
    
    const industryHashtags = {
      'Technology & Software': "#tech #innovation #software #digital #startup #AI #productivity",
      'Healthcare & Medical': "#health #wellness #medical #healthcare #prevention #awareness",
      'Finance & Banking': "#finance #investing #money #business #financial #wealth",
      'Education & Training': "#education #learning #training #knowledge #skills #development"
    };
    
    return industryHashtags[userProfile.industry as keyof typeof industryHashtags] || "#business #growth #success #community #inspiration";
  };
  const getPersonalizedSuggestions = () => {
    if (!userProfile) return [];
    
    const suggestions = [];
    
    if (userProfile.content_types.includes('Educational posts')) {
      suggestions.push(`Share a quick tip about ${userProfile.industry.toLowerCase()}`);
    }
    
    if (userProfile.content_types.includes('Behind-the-scenes content')) {
      suggestions.push('Show your team in action or workspace');
    }
    
    if (userProfile.goals.includes('Build community')) {
      suggestions.push('Ask your audience a question to spark engagement');
    }
    
    return suggestions;
  };

  const renderPreview = () => {
    const platform = activePreview;
    
    if (platform === 'facebook') {
      return (
        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
              YB
            </div>
            <div>
              <div className="font-semibold text-gray-900">Your Business</div>
              <div className="text-xs text-gray-500 flex items-center">
                2 min • <Globe className="w-3 h-3 ml-1" />
              </div>
            </div>
          </div>
          <p className="text-gray-900 mb-3 whitespace-pre-wrap">
            {content || 'Your content will appear here...'}
          </p>
          <div className="border-t pt-2 text-xs text-gray-500">
            Facebook Preview
          </div>
        </div>
      );
    }

    if (platform === 'linkedin') {
      return (
        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
              YB
            </div>
            <div>
              <div className="font-semibold text-gray-900">Your Business</div>
              <div className="text-xs text-gray-500">Company • 2 min</div>
            </div>
          </div>
          <p className="text-gray-900 mb-3 whitespace-pre-wrap">
            {content || 'Your content will appear here...'}
          </p>
          <div className="border-t pt-2 text-xs text-gray-500">
            LinkedIn Preview
          </div>
        </div>
      );
    }

    if (platform === 'instagram') {
      return (
        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
              YB
            </div>
            <div className="font-semibold text-gray-900">yourbusiness</div>
          </div>
          <div className="bg-gray-200 aspect-square rounded-lg mb-3 flex items-center justify-center text-gray-500">
            <Image className="w-12 h-12" />
          </div>
          <p className="text-gray-900 text-sm whitespace-pre-wrap">
            {content || 'Your content will appear here...'}
          </p>
          <div className="border-t pt-2 text-xs text-gray-500 mt-3">
            Instagram Preview
          </div>
        </div>
      );
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold">Create New Post</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Close post composer"
            title="Close post composer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col lg:flex-row">
          {/* Composer */}
          <div className="flex-1 p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Platform Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Select Platforms
                </label>
                <div className="flex space-x-3">
                  {platforms.map((platform) => (
                    <button
                      key={platform.id}
                      type="button"
                      onClick={() => togglePlatform(platform.id)}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-all ${
                        selectedPlatforms.includes(platform.id)
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      title={`Select ${platform.name} platform`}
                    >
                      <div className={`w-4 h-4 rounded ${platform.color}`} />
                      <span>{platform.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Content
                </label>
                {userProfile && getPersonalizedSuggestions().length > 0 && (
                  <div className="mb-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm font-medium text-blue-900 mb-2">💡 Suggestions for you:</p>
                    <ul className="text-sm text-blue-700 space-y-1">
                      {getPersonalizedSuggestions().map((suggestion, index) => (
                        <li key={index} className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>{suggestion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={6}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 resize-none"
                  placeholder={userProfile 
                    ? `Share something valuable with ${userProfile.target_audience}...`
                    : "What do you want to share?"
                  }
                  title="Post content"
                />
                <div className="mt-2 flex justify-between text-sm">
                  <span className="text-gray-500">
                    Characters: {content.length}
                  </span>
                  <span className={`${getCharacterCount() < 100 ? 'text-red-500' : 'text-gray-500'}`}>
                    {getCharacterCount()} remaining for {activePreview}
                  </span>
                </div>
              </div>

              {/* Media Upload */}
              <div>
                <div className="flex space-x-3">
                  <button
                    type="button"
                    className="flex items-center space-x-2 px-4 py-2 border border-dashed border-gray-300 rounded-lg hover:border-gray-400 transition-colors"
                  >
                    <Image className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-600">Add Images or Video</span>
                  </button>
                  
                  <button
                    type="button"
                    onClick={handleAIGenerate}
                    disabled={isGenerating || !content.trim()}
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isGenerating ? (
                      <>
                        <Wand2 className="w-5 h-5 animate-spin" />
                        <span>Generating...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" />
                        <span>AI Enhance</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Scheduling */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  When to Post
                </label>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="schedule"
                      value="now"
                      checked={scheduleType === 'now'}
                      onChange={(e) => setScheduleType(e.target.value as 'now')}
                      className="mr-2"
                    />
                    <span>Post Now</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="schedule"
                      value="schedule"
                      checked={scheduleType === 'schedule'}
                      onChange={(e) => setScheduleType(e.target.value as 'schedule')}
                      className="mr-2"
                    />
                    <span>Schedule for Later</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="schedule"
                      value="optimal"
                      checked={scheduleType === 'optimal'}
                      onChange={(e) => setScheduleType(e.target.value as 'optimal')}
                      className="mr-2"
                    />
                    <span className="flex items-center">
                      <Zap className="w-4 h-4 mr-1 text-yellow-500" />
                      Optimal Time (AI Suggested)
                    </span>
                  </label>
                </div>

                {scheduleType === 'schedule' && (
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <input
                      type="date"
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      title="Select date"
                    />
                    <input
                      type="time"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      title="Select time"
                    />
                  </div>
                )}

                {scheduleType === 'optimal' && (
                  <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm text-yellow-800">
                      {userProfile?.industry === 'Technology & Software' 
                        ? 'AI suggests posting on Tuesday at 10:00 AM when tech professionals are most active'
                        : userProfile?.industry === 'Healthcare & Medical'
                        ? 'AI suggests posting on Wednesday at 1:00 PM for healthcare audiences'
                        : 'AI suggests posting on Tuesday at 2:30 PM for maximum engagement'
                      }
                    </p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  aria-label="Cancel post creation"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  disabled={!content.trim() || selectedPlatforms.length === 0}
                  aria-label={scheduleType === 'now' ? 'Post Now' : 'Schedule Post'}
                >
                  {scheduleType === 'now' ? 'Post Now' : 'Schedule Post'}
                </button>
              </div>
            </form>
          </div>

          {/* Preview */}
          <div className="lg:w-80 border-l bg-gray-50 p-6">
            <div className="mb-4">
              <div className="flex items-center space-x-2 mb-3">
                <Eye className="w-5 h-5 text-gray-500" />
                <span className="font-medium text-gray-900">Preview</span>
              </div>
              <div className="flex space-x-2">
                {selectedPlatforms.map((platformId) => {
                  const platform = platforms.find(p => p.id === platformId);
                  return (
                    <button
                      key={platformId}
                      onClick={() => setActivePreview(platformId)}
                      className={`px-3 py-1 text-sm rounded-full transition-colors ${
                        activePreview === platformId
                          ? 'bg-blue-600 text-white'
                          : 'bg-white text-gray-600 hover:bg-gray-100'
                      }`}
                      aria-label={`Preview ${platform?.name}`}
                      title={`Preview ${platform?.name}`}
                    >
                      {platform?.name}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="bg-gray-100 rounded-lg p-4 min-h-[300px]">
              {renderPreview()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostComposer;