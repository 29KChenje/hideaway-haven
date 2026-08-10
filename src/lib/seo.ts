export function generateOpenGraph({ title, description, url, image }:{title:string,description:string,url:string,image?:string}){
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      images: image ? [{ url: image }] : []
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description
    }
  };
}

export function generateJSONLD(){
  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "name": "Hideaway Haven",
    "description": "Luxury boutique guesthouse in Cape Town, South Africa",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Cape Town",
      "addressCountry": "ZA"
    }
  };
}
