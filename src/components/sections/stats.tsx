import React from 'react';

const Stats = () => {
  const stats = [
    {
      value: "10k+",
      label: "Successful Topups",
    },
    {
      value: "50+",
      label: "Games Supported",
    },
    {
      value: "99.9%",
      label: "Delivery Speed",
    },
    {
      value: "4.9/5",
      label: "User Rating",
    },
  ];

  return (
    <section 
      className="py-10 border-y border-white/5 bg-white/[0.02] backdrop-blur-sm"
      style={{
        boxSizing: 'border-box',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center items-center">
        {stats.map((stat, index) => (
          <div 
            key={index} 
            className="flex flex-col gap-1 relative"
          >
            <span 
              className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500 tracking-tight"
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
              }}
            >
              {stat.value}
            </span>
            <span 
              className="text-[10px] md:text-xs text-gray-400 uppercase tracking-[0.2em] font-bold"
              style={{
                fontFamily: 'var(--font-sans)',
              }}
            >
              {stat.label}
            </span>
            
            {/* Custom Separator Borders for Desktop */}
            {index !== stats.length - 1 && (
              <div 
                className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 w-px h-10 bg-gradient-to-b from-transparent via-white/10 to-transparent"
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;