import React from 'react';
import { MapPin, Bath, BedDouble, ArrowRight, Heart } from 'lucide-react';

export default function Properties() {
  const properties = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "The Pinnacle at Highland Park",
      price: "$2,490,899",
      address: "125 Forest Lane, Denver, CO",
      beds: 5,
      baths: 2,
      badge: "For Sale"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "The Atrium Residences",
      price: "$2,498,890",
      address: "789 Forest Lane, Riyadh",
      beds: 5,
      baths: 2,
      badge: "For Sale"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Silver Oak Residences",
      price: "$4,567,450",
      address: "123 Serenity Drive, Manila",
      beds: 6,
      baths: 4,
      badge: "For Sale"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "The Pinnacle at Denver Park",
      price: "$2,430,900",
      address: "11 Makkah Road, Jeddah",
      beds: 5,
      baths: 3,
      badge: "For Sale"
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Parkview Central Apartments",
      price: "$1,490,899",
      address: "Downtown, Dubai",
      beds: 3,
      baths: 2,
      badge: "For Sale"
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Cedar Ridge Townhomes",
      price: "$4,567,450",
      address: "123 Serenity Drive, Austin, TX",
      beds: 5,
      baths: 2,
      badge: "For Sale"
    }
  ];

  return (
    <div id="properties" className="bg-[#fcfcfc] py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-zinc-900 leading-tight">Explore our premier houses</h2>
            <p className="text-zinc-500 font-medium">Each listing offers unique features, exceptional quality and prime locations. Enjoy luxury living experience.</p>
          </div>
          <button className="bg-zinc-900 hover:bg-zinc-800 text-white rounded-full py-3 px-6 font-semibold transition-colors mt-6 md:mt-0 flex items-center justify-center gap-2">
            See All Properties <ArrowRight className="w-5 h-5"/>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((prop) => (
            <div key={prop.id} className="bg-white rounded-[24px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-zinc-100 group">
              <div className="relative h-64 overflow-hidden">
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-zinc-800 z-10 uppercase tracking-widest shadow-sm">
                  {prop.badge}
                </span>
                <button className="absolute top-4 right-4 bg-white/90 backdrop-blur w-8 h-8 rounded-full flex items-center justify-center text-zinc-500 hover:text-red-500 hover:bg-white z-10 transition-colors shadow-sm">
                  <Heart className="w-4 h-4" />
                </button>
                <img 
                  src={prop.image} 
                  alt={prop.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-xs font-semibold text-zinc-500 mb-4 uppercase tracking-wider">
                  <span className="flex items-center gap-1.5"><BedDouble className="w-4 h-4 text-[#00698C]"/> {prop.beds} Bedrooms</span>
                  <span className="w-1 h-1 bg-zinc-300 rounded-full"></span>
                  <span className="flex items-center gap-1.5"><Bath className="w-4 h-4 text-[#00698C]"/> {prop.baths} Bathroom</span>
                </div>
                
                <h3 className="text-xl font-bold text-zinc-900 mb-2 truncate group-hover:text-[#00698C] transition-colors">
                  {prop.title}
                </h3>
                
                <div className="flex items-center justify-between mt-4">
                  <span className="text-2xl font-black text-zinc-900">{prop.price}</span>
                </div>
                <div className="flex items-center gap-1 mt-2 text-zinc-500 text-sm font-medium">
                  <MapPin className="w-4 h-4" /> {prop.address}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
