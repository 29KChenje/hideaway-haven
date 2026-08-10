import React from 'react';

export default function WhyChoose(){
  return (
    <section className="py-8">
      <h2 className="text-2xl font-serif text-hideaway">Why Choose Hideaway Haven</h2>
      <p className="mt-4 text-gray-700">A luxury boutique experience with warm hospitality, curated amenities and a central Cape Town location.</p>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded shadow">Boutique styling &amp; comfort</div>
        <div className="p-6 bg-white rounded shadow">Personalised service</div>
        <div className="p-6 bg-white rounded shadow">Prime Cape Town location</div>
      </div>
    </section>
  );
}
