import React from 'react';

export default function Stats() {
  const stats = [
    { value: '100%', label: 'Satisfactions Clients' },
    { value: '500+', label: 'Property sells' },
    { value: '150+', label: 'Countries & Cities' },
    { value: '2,00+', label: 'Positive reviews' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-16">
      <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-zinc-200 border-b pb-12 border-zinc-200">
        {stats.map((stat, index) => (
          <div key={index} className="flex flex-col items-center justify-center text-center px-4">
            <h4 className="text-4xl md:text-6xl font-extrabold text-zinc-900 mb-2 tracking-tight">{stat.value}</h4>
            <p className="text-sm font-medium text-zinc-500 tracking-wide">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
