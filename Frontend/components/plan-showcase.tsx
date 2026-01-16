import Link from 'next/link';
import { Wifi, Zap, Gift, Router, Star, Check } from 'lucide-react';

const PlanShowcase = () => {
  const plans = [
    {
      id: 1,
      name: 'Basic Plan',
      speed: '100 Mbps',
      price: '₹499',
      originalPrice: '₹699',
      data: 'Unlimited',
      ott: ['Netflix Basic', 'Prime Video'],
      router: 'Free Router',
      popular: false,
      features: ['HD Streaming', 'Online Gaming', 'Video Calls', 'File Sharing']
    },
    {
      id: 2,
      name: 'Premium Plan',
      speed: '300 Mbps',
      price: '₹799',
      originalPrice: '₹999',
      data: 'Unlimited',
      ott: ['Netflix Premium', 'Prime Video', 'Disney+'],
      router: 'Free WiFi 6 Router',
      popular: true,
      features: ['4K Streaming', 'Online Gaming', 'Video Calls', 'File Sharing', 'Smart Home']
    },
    {
      id: 3,
      name: 'Ultra Plan',
      speed: '500 Mbps',
      price: '₹1299',
      originalPrice: '₹1499',
      data: 'Unlimited',
      ott: ['Netflix Premium', 'Prime Video', 'Disney+', 'Hotstar Premium'],
      router: 'Free WiFi 6 Router + Extender',
      popular: false,
      features: ['4K Streaming', 'Online Gaming', 'Video Calls', 'File Sharing', 'Smart Home', 'Work from Home']
    }
  ];

  return (
    <section 
      className="section-padding bg-gray-50 relative overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/bg-img.avif')"
      }}
    >
      {/* Background Overlay for better text readability */}
      <div className="absolute inset-0 bg-blue-200/80"></div>
      
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Choose Your Perfect Plan
          </h2>
          <p className="text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            High-speed internet plans designed for every need. All plans include unlimited data, 
            free installation, and 24/7 customer support.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-12 px-4 lg:px-0">
          {plans.map((plan) => (
            <div key={plan.id} className="relative">
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="bg-orange-500 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center space-x-2">
                    <Star className="h-4 w-4" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              {/* Plan Card */}
              <div className={`card h-full ${plan.popular ? 'ring-2 ring-orange-500 lg:scale-105' : ''}`}>
                {/* Plan Header */}
                <div className="text-center mb-4 lg:mb-6">
                  <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="flex items-center justify-center space-x-2 mb-3 lg:mb-4">
                    <Wifi className="h-4 w-4 lg:h-5 lg:w-5 text-blue-600" />
                    <span className="text-base lg:text-lg font-semibold text-gray-700">{plan.speed}</span>
                  </div>
                </div>

                {/* Price */}
                <div className="text-center mb-4 lg:mb-6">
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <span className="text-3xl lg:text-4xl font-bold text-blue-600">{plan.price}</span>
                    <span className="text-gray-500 line-through text-sm lg:text-base">{plan.originalPrice}</span>
                  </div>
                  <p className="text-gray-600 text-sm lg:text-base">per month</p>
                </div>

                {/* Data & OTT */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center space-x-3">
                    <Zap className="h-5 w-5 text-green-600" />
                    <span className="text-gray-700">{plan.data} Data</span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3">
                      <Gift className="h-5 w-5 text-purple-600" />
                      <span className="text-gray-700 font-medium">OTT Bundle</span>
                    </div>
                    <div className="ml-8 space-y-1">
                      {plan.ott.map((service, index) => (
                        <div key={index} className="text-sm text-gray-600">• {service}</div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Router className="h-5 w-5 text-orange-600" />
                    <span className="text-gray-700">{plan.router}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <div className="mt-auto">
                  <Link 
                    href="/contact" 
                    className={`block w-full text-center py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                      plan.popular 
                        ? 'bg-orange-500 hover:bg-orange-600 text-white transform hover:scale-105' 
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}
                  >
                    {plan.popular ? 'Get Started Now' : 'Choose Plan'}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <p className="text-gray-600 mb-6">
            Need a custom plan? Contact our team for personalized solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-secondary">
              Get Started Now
            </Link>
            <Link href="/contact" className="btn-outline">
              Contact Sales Team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlanShowcase;
