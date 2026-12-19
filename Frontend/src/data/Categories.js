
const categories = [
  {
    id: 1,
    name: "Fashion",
    slug: "fashion",
    description: "Discover clothing, footwear and accessories for every style.",
    icon: "👗",
    subcategories: [
      { name: "Men's Clothing", slug: "mens-clothing", icon: "👔" },
      { name: "Women's Clothing", slug: "womens-clothing", icon: "👗" },
      { name: "Shoes", slug: "shoes", icon: "👟" },
      { name: "Bags", slug: "bags", icon: "👜" },
      { name: "Watches", slug: "watches", icon: "⌚" },
      { name: "Accessories", slug: "accessories", icon: "💍" },
    ],
  },

  {
    id: 2,
    name: "Electronics",
    slug: "electronics",
    description: "Explore modern technology and electronic devices.",
    icon: "📱",
    subcategories: [
      { name: "Phones", slug: "phones", icon: "📱" },
      { name: "Laptops", slug: "laptops", icon: "💻" },
      { name: "Tablets", slug: "tablets", icon: "📲" },
      { name: "Headphones", slug: "headphones", icon: "🎧" },
      { name: "Smartwatches", slug: "smartwatches", icon: "⌚" },
      { name: "Accessories", slug: "accessories", icon: "🔌" },
    ],
  },

  {
    id: 3,
    name: "Beauty & Fragrance",
    slug: "beauty",
    description: "Find beauty essentials, skincare and beautiful fragrances.",
    icon: "💄",
    subcategories: [
      { name: "Perfumes", slug: "perfumes", icon: "🌸" },
      { name: "Skincare", slug: "skincare", icon: "🧴" },
      { name: "Makeup", slug: "makeup", icon: "💄" },
      { name: "Haircare", slug: "haircare", icon: "💇" },
      { name: "Bodycare", slug: "bodycare", icon: "🧼" },
    ],
  },

  {
    id: 4,
    name: "Cars",
    slug: "cars",
    description: "Discover vehicles, automotive accessories and services.",
    icon: "🚗",
    subcategories: [
      { name: "Cars for Sale", slug: "cars-for-sale", icon: "🚘" },
      { name: "SUVs", slug: "suvs", icon: "🚙" },
      { name: "Luxury Cars", slug: "luxury-cars", icon: "🏎️" },
      { name: "Trucks & Vans", slug: "trucks-vans", icon: "🚚" },
      { name: "Motorcycles", slug: "motorcycles", icon: "🏍️" },
      { name: "Car Accessories", slug: "car-accessories", icon: "🔧" },
      { name: "Car Parts", slug: "car-parts", icon: "⚙️" },
    ],
  },

  {
    id: 5,
    name: "Digital Services",
    slug: "digital-services",
    description: "Find professional digital services and creative solutions.",
    icon: "💻",
    subcategories: [
      { name: "Web Development", slug: "web-development", icon: "🌐" },
      { name: "UI/UX Design", slug: "ui-ux-design", icon: "🎨" },
      { name: "Graphics Design", slug: "graphics-design", icon: "🖌️" },
      { name: "Video Editing", slug: "video-editing", icon: "🎬" },
      { name: "Digital Products", slug: "digital-products", icon: "📦" },
      { name: "Other Digital Services", slug: "other-services", icon: "✨" },
    ],
  },

  {
    id: 6,
    name: "Real Estate",
    slug: "real-estate",
    description: "Explore properties, homes and commercial spaces.",
    icon: "🏡",
    subcategories: [
      { name: "Houses for Sale", slug: "houses-for-sale", icon: "🏠" },
      { name: "Houses for Rent", slug: "houses-for-rent", icon: "🏡" },
      { name: "Land for Sale", slug: "land-for-sale", icon: "🌳" },
      { name: "Apartments", slug: "apartments", icon: "🏢" },
      { name: "Commercial Properties", slug: "commercial-properties", icon: "🏬" },
      { name: "Luxury Properties", slug: "luxury-properties", icon: "🏰" },
    ],
  },
];

export default categories;
