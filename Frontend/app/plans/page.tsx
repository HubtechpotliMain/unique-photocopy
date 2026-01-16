import Navigation from '../../components/navigation';
import Footer from '../../components/footer';
import Link from 'next/link';
import { Wifi, Zap, Gift, Router, Check, Star, Download, Clock, Shield, Users, Globe } from 'lucide-react';

export default function PlansPage() {
  const plans = [
    {
      id: 1,
      name: 'Basic Plan',
      speed: '100 Mbps',
      price: '₹499',
      originalPrice: '₹699',
      data: 'Unlimited',
      ott: ['Netflix Basic', 'Prime Video'],
      router: 'Free WiFi Router',
      installation: 'Free',
      contract: 'No Contract',
      features: ['HD Streaming', 'Online Gaming', 'Video Calls', 'File Sharing', 'Email & Browsing'],
      popular: false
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
      installation: 'Free',
      contract: 'No Contract',
      features: ['4K Streaming', 'Online Gaming', 'Video Calls', 'File Sharing', 'Smart Home', 'Work from Home'],
      popular: true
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
      installation: 'Free',
      contract: 'No Contract',
      features: ['4K Streaming', 'Online Gaming', 'Video Calls', 'File Sharing', 'Smart Home', 'Work from Home', 'Multiple Devices'],
      popular: false
    },
    {
      id: 4,
      name: 'Gigabit Plan',
      speed: '1 Gbps',
      price: '₹1999',
      originalPrice: '₹2499',
      data: 'Unlimited',
      ott: ['Netflix Premium', 'Prime Video', 'Disney+', 'Hotstar Premium', 'Apple TV+'],
      router: 'Free WiFi 6 Router + Mesh System',
      installation: 'Free',
      contract: 'No Contract',
      features: ['8K Streaming', 'Professional Gaming', 'Video Calls', 'File Sharing', 'Smart Home', 'Work from Home', 'Multiple Devices', 'Business Use'],
      popular: false
    }
  ];

  const ottServices = [
    {
      name: 'Netflix',
      plans: ['Basic', 'Basic', 'Premium', 'Premium'],
      description: 'Unlimited movies, TV shows, and documentaries'
    },
    {
      name: 'Prime Video',
      plans: ['Included', 'Included', 'Included', 'Included'],
      description: 'Exclusive Amazon Originals and popular content'
    },
    {
      name: 'Disney+',
      plans: ['Not Included', 'Included', 'Included', 'Included'],
      description: 'Disney, Pixar, Marvel, and Star Wars content'
    },
    {
      name: 'Hotstar',
      plans: ['Not Included', 'Not Included', 'Premium', 'Premium'],
      description: 'Sports, movies, and TV shows in multiple languages'
    },
    {
      name: 'Apple TV+',
      plans: ['Not Included', 'Not Included', 'Not Included', 'Included'],
      description: 'Apple Original series and movies'
    }
  ];

  const installationFeatures = [
    {
      icon: Clock,
      title: 'Same-Day Installation',
      description: 'Get connected within hours, not days'
    },
    {
      icon: Shield,
      title: 'Professional Setup',
      description: 'Certified technicians ensure proper installation'
    },
    {
      icon: Users,
      title: 'Free Installation',
      description: 'No hidden charges or setup fees'
    },
    {
      icon: Globe,
      title: 'Wide Coverage',
      description: 'Available in 50+ cities across India'
    }
  ];

  const routerOffers = [
    {
      name: 'Basic WiFi Router',
      plans: ['Basic Plan'],
      features: ['Dual-band WiFi', 'Up to 100 Mbps', 'Basic security', 'Easy setup'],
      image: '/placeholder-logo.png'
    },
    {
      name: 'WiFi 6 Router',
      plans: ['Premium Plan', 'Ultra Plan'],
      features: ['WiFi 6 technology', 'Up to 1 Gbps', 'Advanced security', 'Better coverage'],
      image: '/placeholder-logo.png'
    },
    {
      name: 'Mesh WiFi System',
      plans: ['Gigabit Plan'],
      features: ['Whole home coverage', 'Seamless roaming', 'Advanced features', 'Professional grade'],
      image: '/placeholder-logo.png'
    }
  ];

  return (
    <>
      <main 
        className="min-h-screen bg-gray-50 relative overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/bg-img.avif')"
        }}
      >
        {/* Background Overlay for better text readability */}
        <div className="absolute inset-0 bg-blue-200/80"></div>
        
        <div className="relative z-10">
          <Navigation />
          
          <div className="container-custom py-6 lg:py-8">
        {/* Page Header Section */}
        <div>
          <div className="text-center mb-12 lg:mb-16">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Internet Plans & Pricing</h1>
            <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
              Choose from our range of high-speed internet plans designed for every need. 
              All plans include unlimited data, free installation, and premium OTT bundles.
            </p>
          </div>
          {/* Plans Comparison Table */}
          <div className="mb-16 lg:mb-20">
            <div className="text-center mb-8 lg:mb-12">
              <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Plan Comparison</h2>
              <p className="text-lg lg:text-xl text-gray-600 px-4">Compare our plans and choose the perfect one for you</p>
            </div>

            <div className="overflow-x-auto px-4 lg:px-0">
              <div className="min-w-[800px] lg:min-w-[1200px]">
                <div className="grid grid-cols-5 gap-4">
                  {/* Header Row */}
                  <div className="p-4"></div>
                  {plans.map((plan) => (
                    <div key={plan.id} className={`text-center p-4 rounded-lg ${plan.popular ? 'bg-orange-50 border-2 border-orange-200' : 'bg-white'}`}>
                      {plan.popular && (
                        <div className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
                          MOST POPULAR
                        </div>
                      )}
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                      <div className="text-3xl font-bold text-blue-600 mb-1">{plan.price}</div>
                      <div className="text-sm text-gray-500 line-through mb-3">{plan.originalPrice}</div>
                      <div className="text-lg font-semibold text-gray-700 mb-2">{plan.speed}</div>
                      <div className="text-sm text-gray-600">per month</div>
                    </div>
                  ))}

                  {/* Speed */}
                  <div className="bg-gray-100 p-4 rounded-lg font-semibold text-gray-700">Speed</div>
                  {plans.map((plan) => (
                    <div key={plan.id} className="bg-white p-4 rounded-lg text-center">
                      <div className="text-lg font-semibold text-gray-900">{plan.speed}</div>
                    </div>
                  ))}

                  {/* Data */}
                  <div className="bg-gray-100 p-4 rounded-lg font-semibold text-gray-700">Data</div>
                  {plans.map((plan) => (
                    <div key={plan.id} className="bg-white p-4 rounded-lg text-center">
                      <div className="text-lg font-semibold text-gray-900">{plan.data}</div>
                    </div>
                  ))}

                  {/* OTT Bundles */}
                  <div className="bg-gray-100 p-4 rounded-lg font-semibold text-gray-700">OTT Bundles</div>
                  {plans.map((plan) => (
                    <div key={plan.id} className="bg-white p-4 rounded-lg">
                      <div className="space-y-1">
                        {plan.ott.map((service, index) => (
                          <div key={index} className="text-sm text-gray-700">• {service}</div>
                        ))}
                      </div>
                    </div>
                  ))}

                  {/* Router */}
                  <div className="bg-gray-100 p-4 rounded-lg font-semibold text-gray-700">Router</div>
                  {plans.map((plan) => (
                    <div key={plan.id} className="bg-white p-4 rounded-lg text-center">
                      <div className="text-sm text-gray-700">{plan.router}</div>
                    </div>
                  ))}

                  {/* Installation */}
                  <div className="bg-gray-100 p-4 rounded-lg font-semibold text-gray-700">Installation</div>
                  {plans.map((plan) => (
                    <div key={plan.id} className="bg-white p-4 rounded-lg text-center">
                      <div className="text-sm text-gray-700">{plan.installation}</div>
                    </div>
                  ))}

                  {/* Contract */}
                  <div className="bg-gray-100 p-4 rounded-lg font-semibold text-gray-700">Contract</div>
                  {plans.map((plan) => (
                    <div key={plan.id} className="bg-white p-4 rounded-lg text-center">
                      <div className="text-sm text-gray-700">{plan.contract}</div>
                    </div>
                  ))}

                  {/* Features */}
                  <div className="bg-gray-100 p-4 rounded-lg font-semibold text-gray-700">Key Features</div>
                  {plans.map((plan) => (
                    <div key={plan.id} className="bg-white p-4 rounded-lg">
                      <div className="space-y-1">
                        {plan.features.map((feature, index) => (
                          <div key={index} className="text-sm text-gray-700">• {feature}</div>
                        ))}
                      </div>
                    </div>
                  ))}

                                  {/* CTA */}
                  <div className="bg-gray-100 p-4 rounded-lg font-semibold text-gray-700">Get Started</div>
                  {plans.map((plan) => (
                    <div key={plan.id} className="bg-white p-4 rounded-lg">
                      <Link href="/contact" className={`block w-full py-2 px-4 rounded-lg font-semibold transition-all duration-300 text-center ${
                        plan.popular 
                          ? 'bg-orange-500 hover:bg-orange-600 text-white' 
                          : 'bg-blue-600 hover:bg-blue-700 text-white'
                      }`}>
                        {plan.popular ? 'Get Started Now' : 'Choose Plan'}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* OTT Services Details Section */}
        <div className="mb-16 lg:mb-20">
          <div className="text-center mb-8 lg:mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">OTT Streaming Services</h2>
            <p className="text-lg lg:text-xl text-gray-600 px-4">Enjoy premium entertainment with our bundled OTT services</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 px-4 lg:px-0">
            {ottServices.map((service, index) => (
              <div key={index} className="card hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-purple-100 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                    <Gift className="h-8 w-8 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{service.name}</h3>
                  <p className="text-gray-600 text-sm">{service.description}</p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-700">Available in Plans:</h4>
                  <div className="space-y-2">
                    {service.plans.map((plan, planIndex) => (
                      <div key={planIndex} className="flex items-center space-x-2">
                        <Check className="h-4 w-4 text-green-600" />
                        <span className="text-sm text-gray-700">{plan}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Installation Features Section */}
        <div className="mb-16 lg:mb-20">
          <div className="text-center mb-8 lg:mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Installation & Setup</h2>
            <p className="text-lg lg:text-xl text-gray-600 px-4">Professional installation service with no hidden charges</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 px-4 lg:px-0">
            {installationFeatures.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-blue-100 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                  <feature.icon className="h-10 w-10 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Router Offers Section */}
        <div className="mb-16 lg:mb-20">
          <div className="text-center mb-8 lg:mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Free Router Offers</h2>
            <p className="text-lg lg:text-xl text-gray-600 px-4">High-quality routers included with every plan</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 px-4 lg:px-0">
            {routerOffers.map((router, index) => (
              <div key={index} className="card hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="text-center mb-6">
                  <div className="w-24 h-24 bg-gray-200 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                    <Router className="h-12 w-12 text-gray-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{router.name}</h3>
                  <p className="text-sm text-gray-600">Compatible with:</p>
                  <div className="space-y-1 mt-2">
                    {router.plans.map((plan, planIndex) => (
                      <span key={planIndex} className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mr-1 mb-1">
                        {plan}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-700">Features:</h4>
                  <div className="space-y-2">
                    {router.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <Check className="h-4 w-4 text-green-600" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-12 text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Choose your perfect plan and experience lightning-fast internet with premium OTT bundles.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-secondary">
                Get Started Now
              </Link>
              <Link href="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-blue-600">
                Contact Sales Team
              </Link>
            </div>
          </div>
        </div>
      </div>
      </div>
    </main>
    
    <Footer />
    </>
  );
}
