import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  Brain, 
  Globe, 
  Users, 
  Zap, 
  Award, 
  CheckCircle, 
  ArrowRight,
  Star,
  PlayCircle
} from 'lucide-react';

export default function LandingPage() {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Curation',
      description: 'Personalized news feed that learns your interests and delivers credible content with real-time fact-checking.'
    },
    {
      icon: Users,
      title: 'Social Journalism Network',
      description: 'Connect with verified journalists and citizen reporters worldwide. Share stories, collaborate, and build credibility.'
    },
    {
      icon: Shield,
      title: 'Encrypted & Secure',
      description: 'Fear-free reporting with end-to-end encryption for sensitive journalism and whistleblower protection.'
    },
    {
      icon: Globe,
      title: 'Multi-Language Support',
      description: 'Voice-enabled news delivery in multiple languages, bridging global and local news seamlessly.'
    },
    {
      icon: Zap,
      title: 'Real-Time Updates',
      description: 'Breaking news alerts with credibility scoring and adaptive learning from your reading patterns.'
    },
    {
      icon: Award,
      title: 'Cambliss Points Rewards',
      description: 'Earn points for verified contributions, redeemable for subscriptions, books, and exclusive content.'
    }
  ];

  const subscriptionTiers = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: [
        'Basic news feed',
        'Limited AI curation',
        'Community access',
        'Basic messaging'
      ],
      cta: 'Get Started',
      popular: false
    },
    {
      name: 'Premium',
      price: '$9.99',
      period: 'month',
      features: [
        'Unlimited AI curation',
        'Voice-enabled articles',
        'Advanced credibility scoring',
        'Priority support',
        'Encrypted messaging',
        'Mobile app access'
      ],
      cta: 'Start Free Trial',
      popular: true
    },
    {
      name: 'Pro',
      price: '$19.99',
      period: 'month',
      features: [
        'Everything in Premium',
        'Journalist marketplace access',
        'Advanced analytics',
        'API access',
        'White-label options',
        'Dedicated support'
      ],
      cta: 'Contact Sales',
      popular: false
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                The Future of
                <span className="text-blue-300"> News</span> is
                <span className="text-blue-300"> Personal</span>
              </h1>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Experience AI-powered news curation, connect with verified journalists worldwide, 
                and contribute to a global network of credible reporting. Your voice matters.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/auth"
                  className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-flex items-center justify-center"
                >
                  Start Your Journey
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <button className="border border-blue-300 text-blue-100 px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors inline-flex items-center justify-center">
                  <PlayCircle className="mr-2 w-5 h-5" />
                  Watch Demo
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-sm">AI analyzing 50,000+ sources</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                    <span className="text-sm">Credibility score: 94%</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
                    <span className="text-sm">12 languages supported</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <span className="text-sm">2.3M verified journalists</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Revolutionizing News Consumption
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Combine the power of AI with human journalism to deliver personalized, credible, and engaging news experiences.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-8 hover:bg-gray-100 transition-colors">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-6">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Platform Section */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                "Raise Your Voice" 
                <span className="block text-blue-600">Social Journalism Network</span>
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Connect with journalists worldwide, share breaking news, collaborate on investigations, 
                and monetize your expertise through our integrated marketplace.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Verified Journalist Network</h4>
                    <p className="text-gray-600">Connect with credentialed professionals and citizen reporters</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Encrypted Collaboration</h4>
                    <p className="text-gray-600">Secure file sharing and messaging for sensitive reporting</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Monetization Tools</h4>
                    <p className="text-gray-600">Sell reports, offer consultations, and earn from content</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <img
                    src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop"
                    alt="Journalist"
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <h4 className="font-semibold">Alex Rivera</h4>
                    <p className="text-sm text-gray-500">Verified Journalist</p>
                  </div>
                  <div className="ml-auto bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                    Live
                  </div>
                </div>
                <p className="text-gray-800 mb-3">
                  🔴 BREAKING: Major developments in climate legislation. Reporting live from Capitol Hill.
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-4">
                    <span>💬 23 comments</span>
                    <span>🔄 45 shares</span>
                    <span>❤️ 127 likes</span>
                  </div>
                  <span>2 min ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Choose Your News Experience
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From free access to premium features, find the perfect plan for your news consumption needs.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {subscriptionTiers.map((tier, index) => (
              <div key={index} className={`rounded-2xl p-8 ${
                tier.popular 
                  ? 'bg-blue-600 text-white shadow-2xl scale-105' 
                  : 'bg-gray-50 text-gray-900'
              }`}>
                {tier.popular && (
                  <div className="flex items-center justify-center mb-4">
                    <div className="bg-white/20 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                      <Star className="w-4 h-4 mr-1" />
                      Most Popular
                    </div>
                  </div>
                )}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold">{tier.price}</span>
                    <span className={`text-lg ${tier.popular ? 'text-blue-100' : 'text-gray-500'}`}>
                      /{tier.period}
                    </span>
                  </div>
                </div>
                
                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircle className={`w-5 h-5 ${
                        tier.popular ? 'text-blue-200' : 'text-green-500'
                      }`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link
                  to="/auth"
                  className={`w-full py-3 px-6 rounded-lg font-semibold text-center block transition-colors ${
                    tier.popular
                      ? 'bg-white text-blue-600 hover:bg-blue-50'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {tier.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Transform Your News Experience?
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Join thousands of readers, journalists, and citizen reporters who are already part of the Cambliss community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/auth"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-flex items-center justify-center"
            >
              Get Started Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              to="/auth"
              className="border border-blue-300 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-flex items-center justify-center"
            >
              Schedule Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}