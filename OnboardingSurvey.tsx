import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Zap, Target, Users, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';
import './OnboardingSurvey.css';

import type { UserProfile } from '../lib/supabase';

interface OnboardingSurveyProps {
  onComplete: (profile: UserProfile) => void;
}

const OnboardingSurvey: React.FC<OnboardingSurveyProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [profile, setProfile] = useState<UserProfile>({
    id: '',
    user_id: '',
    industry: '',
    business_size: '',
    goals: [],
    target_audience: '',
    current_challenges: [],
    posting_frequency: '',
    content_types: [],
    experience: '',
    timezone: '',
    created_at: '',
    updated_at: ''
  });

  const steps = [
    {
      id: 'welcome',
      title: 'Welcome to SocialFlow!',
      subtitle: 'Let\'s personalize your experience',
      icon: Zap
    },
    {
      id: 'industry',
      title: 'What industry are you in?',
      subtitle: 'This helps us suggest relevant content',
      icon: Target
    },
    {
      id: 'business',
      title: 'Tell us about your business',
      subtitle: 'Size and audience information',
      icon: Users
    },
    {
      id: 'goals',
      title: 'What are your main goals?',
      subtitle: 'Select all that apply',
      icon: TrendingUp
    },
    {
      id: 'challenges',
      title: 'What challenges do you face?',
      subtitle: 'We\'ll help you overcome these',
      icon: Target
    },
    {
      id: 'preferences',
      title: 'Content preferences',
      subtitle: 'How often and what type of content',
      icon: CheckCircle
    }
  ];

  const industries = [
    'Technology & Software',
    'Healthcare & Medical',
    'Finance & Banking',
    'Education & Training',
    'Retail & E-commerce',
    'Food & Beverage',
    'Real Estate',
    'Marketing & Advertising',
    'Consulting & Professional Services',
    'Manufacturing',
    'Non-profit',
    'Other'
  ];

  const businessSizes = [
    'Solo entrepreneur',
    'Small business (2-10 employees)',
    'Medium business (11-50 employees)',
    'Large business (51-200 employees)',
    'Enterprise (200+ employees)'
  ];

  const goalOptions = [
    'Increase brand awareness',
    'Generate more leads',
    'Drive website traffic',
    'Improve customer engagement',
    'Build community',
    'Establish thought leadership',
    'Increase sales',
    'Recruit talent'
  ];

  const challengeOptions = [
    'Finding time to create content',
    'Coming up with content ideas',
    'Maintaining consistent posting',
    'Measuring ROI and effectiveness',
    'Managing multiple platforms',
    'Creating engaging visuals',
    'Understanding best posting times',
    'Growing follower count'
  ];

  const contentTypeOptions = [
    'Educational posts',
    'Behind-the-scenes content',
    'Product/service promotions',
    'Industry news and insights',
    'Customer testimonials',
    'Company culture posts',
    'How-to guides and tips',
    'User-generated content'
  ];

  const postingFrequencies = [
    'Daily',
    '3-4 times per week',
    '1-2 times per week',
    'Few times per month',
    'As needed'
  ];

  const experienceLevels = [
    'Complete beginner',
    'Some experience',
    'Intermediate',
    'Advanced',
    'Expert'
  ];

  const handleMultiSelect = (field: keyof UserProfile, value: string) => {
    const currentValues = (profile as any)[field] as string[];
    const newValues = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value];
    setProfile(prev => ({ ...prev, [field]: newValues }));
  };

  const handleSingleSelect = (field: keyof UserProfile, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: return true; // Welcome step
      case 1: return profile.industry !== '';
  case 2: return profile.business_size !== '' && profile.target_audience !== '';
  case 3: return profile.goals.length > 0;
  case 4: return profile.current_challenges.length > 0;
  case 5: return profile.posting_frequency !== '' && profile.content_types.length > 0 && profile.experience !== '';
      default: return false;
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Add small delay for better UX
      setTimeout(() => {
        onComplete(profile);
      }, 300);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto">
              <Zap className="w-10 h-10 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Welcome to SocialFlow!</h2>
              <p className="text-lg text-gray-600 mb-6">
                Let's take a quick survey to personalize your social media automation experience. 
                This will help us provide you with the most relevant content suggestions and tools.
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-blue-800 text-sm">
                  ⏱️ This will take about 2-3 minutes and will significantly improve your experience
                </p>
              </div>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <Target className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">What industry are you in?</h2>
              <p className="text-gray-600">This helps us suggest relevant content and best practices</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {industries.map((industry) => (
                <button
                  key={industry}
                  onClick={() => handleSingleSelect('industry', industry)}
                  className={`p-4 text-left border rounded-lg transition-all hover:border-blue-300 ${
                    profile.industry === industry
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {industry}
                </button>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <Users className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Tell us about your business</h2>
              <p className="text-gray-600">Size and audience help us tailor our recommendations</p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Business size</h3>
              <div className="space-y-2">
                {businessSizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => handleSingleSelect('business_size', size)}
                    className={`w-full p-3 text-left border rounded-lg transition-all hover:border-blue-300 ${
                      profile.business_size === size
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Target audience</h3>
              <textarea
                value={profile.target_audience}
                onChange={(e) => handleSingleSelect('target_audience', e.target.value)}
                placeholder="Describe your target audience (e.g., small business owners, tech professionals, young parents...)"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 resize-none"
                rows={3}
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <TrendingUp className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">What are your main goals?</h2>
              <p className="text-gray-600">Select all that apply - we'll help you achieve them</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {goalOptions.map((goal) => (
                <button
                  key={goal}
                  onClick={() => handleMultiSelect('goals', goal)}
                  className={`p-4 text-left border rounded-lg transition-all hover:border-blue-300 flex items-center ${
                    profile.goals.includes(goal)
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className={`w-5 h-5 rounded border-2 mr-3 flex items-center justify-center ${
                    profile.goals.includes(goal)
                      ? 'border-blue-500 bg-blue-500'
                      : 'border-gray-300'
                  }`}>
                    {profile.goals.includes(goal) && (
                      <CheckCircle className="w-3 h-3 text-white" />
                    )}
                  </div>
                  {goal}
                </button>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <Target className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">What challenges do you face?</h2>
              <p className="text-gray-600">We'll provide tools and suggestions to help overcome these</p>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {challengeOptions.map((challenge) => (
                <button
                  key={challenge}
                  onClick={() => handleMultiSelect('current_challenges', challenge)}
                  className={`p-4 text-left border rounded-lg transition-all hover:border-blue-300 flex items-center ${
                    profile.current_challenges.includes(challenge)
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className={`w-5 h-5 rounded border-2 mr-3 flex items-center justify-center ${
                    profile.current_challenges.includes(challenge)
                      ? 'border-blue-500 bg-blue-500'
                      : 'border-gray-300'
                  }`}>
                    {profile.current_challenges.includes(challenge) && (
                      <CheckCircle className="w-3 h-3 text-white" />
                    )}
                  </div>
                  {challenge}
                </button>
              ))}
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <CheckCircle className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Content preferences</h2>
              <p className="text-gray-600">Final step - tell us about your content strategy</p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">How often do you want to post?</h3>
              <div className="space-y-2">
                {postingFrequencies.map((frequency) => (
                  <button
                    key={frequency}
                    onClick={() => handleSingleSelect('posting_frequency', frequency)}
                    className={`w-full p-3 text-left border rounded-lg transition-all hover:border-blue-300 ${
                      profile.posting_frequency === frequency
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {frequency}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">What type of content interests you?</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {contentTypeOptions.map((type) => (
                  <button
                    key={type}
                    onClick={() => handleMultiSelect('content_types', type)}
                    className={`p-3 text-left border rounded-lg transition-all hover:border-blue-300 flex items-center ${
                      profile.content_types.includes(type)
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded border-2 mr-3 flex items-center justify-center ${
                      profile.content_types.includes(type)
                        ? 'border-blue-500 bg-blue-500'
                        : 'border-gray-300'
                    }`}>
                      {profile.content_types.includes(type) && (
                        <CheckCircle className="w-2 h-2 text-white" />
                      )}
                    </div>
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Your social media experience level</h3>
              <div className="space-y-2">
                {experienceLevels.map((level) => (
                  <button
                    key={level}
                    onClick={() => handleSingleSelect('experience', level)}
                    className={`w-full p-3 text-left border rounded-lg transition-all hover:border-blue-300 ${
                      profile.experience === level
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Progress Bar */}
        <div className="bg-gray-50 px-6 py-4 border-b">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">
              Step {currentStep + 1} of {steps.length}
            </span>
            <span className="text-sm text-gray-500">
              {Math.round(((currentStep + 1) / steps.length) * 100)}% complete
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="progress-bar"
              aria-label="Progress bar"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="p-8 overflow-y-auto max-h-[calc(90vh-200px)]">
          {renderStepContent()}
        </div>

        {/* Navigation */}
        <div className="bg-gray-50 px-8 py-6 border-t flex items-center justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              currentStep === 0
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-600 hover:bg-gray-200'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className={`flex items-center space-x-2 px-6 py-2 rounded-lg font-medium transition-colors ${
              canProceed()
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <span>{currentStep === steps.length - 1 ? 'Complete Setup' : 'Next'}</span>
            {currentStep === steps.length - 1 ? (
              <ArrowRight className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingSurvey;