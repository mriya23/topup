import React from 'react';
import { Truck, ShieldCheck, CreditCard, Tag, Globe, Star } from 'lucide-react';

const TopUpFeatureCard = ({ 
  icon: Icon, 
  title, 
  description 
}: { 
  icon: React.ElementType, 
  title: string, 
  description: string 
}) => {
  return (
    <div className="glass group relative p-8 rounded-2xl transition-all duration-300 hover:translate-y-[-4px] backdrop-blur-xl bg-white/[0.03] border border-white/[0.05] hover:border-purple-500/30 overflow-hidden">
      {/* Hover Background Glow */}
      <div className="absolute inset-0 bg-purple-500/0 group-hover:bg-purple-500/[0.02] transition-colors duration-300 pointer-events-none" />
      
      {/* Icon Container */}
      <div className="relative w-14 h-14 bg-purple-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-500/20 transition-colors duration-300">
        <Icon className="w-7 h-7 text-purple-400 group-hover:scale-110 transition-transform duration-300" strokeWidth={2.5} />
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold mb-3 text-gray-100 group-hover:text-purple-300 transition-colors duration-300">
        {title}
      </h3>
      <p className="text-[#9ca3af] leading-relaxed text-sm">
        {description}
      </p>
    </div>
  );
};

export default function FeaturesSection() {
  const topUpBenefits = [
    {
      icon: Truck,
      title: "Instant Delivery",
      description: "Receive your credits or currency within seconds of payment completion. No waiting, just play."
    },
    {
      icon: ShieldCheck,
      title: "Secure Payments",
      description: "Enterprise-grade SSL encryption and secure processing for every single transaction you make."
    },
    {
      icon: CreditCard,
      title: "Multiple Methods",
      description: "Pay your way. We support Cards, PayPal, Crypto, and regional local payment providers."
    },
    {
      icon: Tag,
      title: "Best Prices",
      description: "We bypass distributors to offer you the most competitive rates in the global market."
    },
    {
      icon: Globe,
      title: "Global Support",
      description: "Our dedicated 24/7 team is available across all time zones to ensure your satisfaction."
    },
    {
      icon: Star,
      title: "Loyalty Points",
      description: "Earn points with every purchase. Redeem them for exclusive discounts and free top-ups."
    }
  ];

  return (
    <section className="py-24 px-6 relative overflow-hidden bg-black">
      {/* Background radial effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-6xl opacity-20 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-purple-500/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
            Why Choose <span className="text-[#a855f7] text-glow">JackHub</span> ?
          </h2>
          <p className="text-[#9ca3af] text-lg">
            Packed with features you won&apos;t find anywhere else.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topUpBenefits.map((benefit, index) => (
            <TopUpFeatureCard 
              key={index}
              icon={benefit.icon}
              title={benefit.title}
              description={benefit.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}