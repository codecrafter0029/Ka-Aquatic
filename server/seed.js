import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Product } from './models/Product.js';

dotenv.config();

const PRODUCTS = [
  // Fish's
  { 
    id: 'f1', 
    category: 'fish', 
    name: 'Neon Tetra (Aquarium Fresh)', 
    price: 2.49, 
    rating: 4.8, 
    isNew: true,
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=0,4',
    tags: ['freshwater', 'neon', 'tetra', 'schooling', 'small', 'colorful', 'easy']
  },
  { 
    id: 'f2', 
    category: 'fish', 
    name: 'Red Cap Oranda Goldfish', 
    price: 18.99, 
    rating: 4.9, 
    isNew: false,
    image: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=4,8',
    tags: ['coldwater', 'goldfish', 'oranda', 'fancy', 'slow', 'large', 'redcap']
  },
  { 
    id: 'f3', 
    category: 'fish', 
    name: 'Halfmoon Betta Fish (Male)', 
    price: 14.99, 
    rating: 4.7, 
    isNew: false,
    image: 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=8,12',
    tags: ['freshwater', 'betta', 'halfmoon', 'colorful', 'aggressive', 'single', 'male']
  },
  { 
    id: 'f4', 
    category: 'fish', 
    name: 'Blue Guppies (Breeding Pair)', 
    price: 9.99, 
    rating: 4.5, 
    isNew: true,
    image: 'https://images.unsplash.com/photo-1508817628294-5a453fa0b8fb?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=2,6',
    tags: ['freshwater', 'guppy', 'blue', 'breeding', 'pair', 'active', 'easy']
  },
  
  // Accessories
  { 
    id: 'a1', 
    category: 'accessories', 
    name: 'Smart Submersible Water Heater 100W', 
    price: 24.99, 
    rating: 4.6, 
    isNew: false,
    image: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=6,10',
    tags: ['heater', 'temperature', 'submersible', 'hardware', '100w', 'smart']
  },
  { 
    id: 'a2', 
    category: 'accessories', 
    name: 'Ultra-Quiet Double Outlet Air Pump', 
    price: 16.49, 
    rating: 4.7, 
    isNew: true,
    image: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=3,7',
    tags: ['pump', 'air-pump', 'aerator', 'oxygen', 'quiet', 'double-outlet']
  },
  { 
    id: 'a3', 
    category: 'accessories', 
    name: 'Full Spectrum RGB LED Light Bar', 
    price: 39.99, 
    rating: 4.9, 
    isNew: false,
    image: 'https://images.unsplash.com/photo-1565814636199-ae8133055c1c?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=7,11',
    tags: ['light', 'led', 'rgb', 'lighting', 'full-spectrum', 'plants']
  },
  
  // Toys
  { 
    id: 't1', 
    category: 'toys', 
    name: 'Ancient Greek Temple Castle Decor', 
    price: 12.99, 
    rating: 4.4, 
    isNew: false,
    image: 'https://images.unsplash.com/photo-1618083707368-b3823daa2726?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=1,5',
    tags: ['decor', 'castle', 'greek-temple', 'hideout', 'ornament', 'cave']
  },
  { 
    id: 't2', 
    category: 'toys', 
    name: 'Sunken Pirate Shipwreck (2-Piece)', 
    price: 21.99, 
    rating: 4.8, 
    isNew: true,
    image: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=5,9',
    tags: ['decor', 'shipwreck', 'pirate-ship', 'hideout', 'ornament', 'large-decor']
  },
  { 
    id: 't3', 
    category: 'toys', 
    name: 'Glowing Silicone Jellyfish Ornament', 
    price: 6.99, 
    rating: 4.2, 
    isNew: false,
    image: 'https://images.unsplash.com/photo-1545671913-b89ac1b4ac10?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=9,13',
    tags: ['decor', 'jellyfish', 'glowing', 'silicone', 'ornament', 'colorful']
  },
  
  // Net
  { 
    id: 'n1', 
    category: 'net', 
    name: 'Fine Mesh Aquarium Fish Net (4")', 
    price: 3.49, 
    rating: 4.5, 
    isNew: false,
    image: 'https://images.unsplash.com/photo-1516641396056-0ce60a37defb?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=4,8',
    tags: ['net', 'mesh', 'maintenance', 'handling', '4-inch', 'safe']
  },
  { 
    id: 'n2', 
    category: 'net', 
    name: 'Telescopic Long Handle Net (6")', 
    price: 7.99, 
    rating: 4.6, 
    isNew: true,
    image: 'https://images.unsplash.com/photo-1534951009808-766178b47a4f?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=0,4',
    tags: ['net', 'telescopic', 'long-handle', 'maintenance', '6-inch', 'extendable']
  },
  
  // Foods
  { 
    id: 'fd1', 
    category: 'foods', 
    name: 'Premium Tropical Fish Flakes 150g', 
    price: 8.99, 
    rating: 4.8, 
    isNew: false,
    image: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=6,10',
    tags: ['food', 'flakes', 'tropical-fish', 'feeding', 'nutrition', 'daily']
  },
  { 
    id: 'fd2', 
    category: 'foods', 
    name: 'Freeze-Dried Bloodworms High Protein', 
    price: 12.49, 
    rating: 4.9, 
    isNew: true,
    image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=2,6',
    tags: ['food', 'worms', 'bloodworms', 'high-protein', 'treat', 'freeze-dried']
  },
  { 
    id: 'fd3', 
    category: 'foods', 
    name: 'Sinkable Algae Wafers for Plecos', 
    price: 6.99, 
    rating: 4.7, 
    isNew: false,
    image: 'https://images.unsplash.com/photo-1512446813933-466b17a6e04d?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=8,12',
    tags: ['food', 'wafers', 'algae', 'pleco', 'bottom-feeder', 'sinkable']
  },
  
  // Plants
  { 
    id: 'p1', 
    category: 'plants', 
    name: 'Anubias Nana Live Plant on Driftwood', 
    price: 11.99, 
    rating: 4.7, 
    isNew: true,
    image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=3,7',
    tags: ['plant', 'live-plant', 'anubias', 'driftwood', 'low-light', 'aquascape']
  },
  { 
    id: 'p2', 
    category: 'plants', 
    name: 'Java Moss Spawning Mat (4"x4")', 
    price: 8.49, 
    rating: 4.5, 
    isNew: false,
    image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=7,11',
    tags: ['plant', 'live-plant', 'moss', 'spawning', 'breeding', 'carpet']
  },
  { 
    id: 'p3', 
    category: 'plants', 
    name: 'Amazon Sword (Echinodorus Grisebachii)', 
    price: 9.49, 
    rating: 4.6, 
    isNew: false,
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=0,4',
    tags: ['plant', 'live-plant', 'amazon-sword', 'background', 'easy-care', 'root-feeder']
  },
  
  // Sands
  { 
    id: 's1', 
    category: 'sands', 
    name: 'Natural White Bio-Sand Substrate 5kg', 
    price: 13.99, 
    rating: 4.8, 
    isNew: false,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=5,9',
    tags: ['sand', 'substrate', 'white-sand', 'bio-sand', 'natural', '5kg']
  },
  { 
    id: 's2', 
    category: 'sands', 
    name: 'Active Black Quartz Sand Substrate 5kg', 
    price: 15.49, 
    rating: 4.7, 
    isNew: true,
    image: 'https://images.unsplash.com/photo-1541943187604-8f3a388f6153?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=9,13',
    tags: ['sand', 'substrate', 'black-sand', 'quartz', 'active-substrate', '5kg']
  },
  
  // Canister Filter
  { 
    id: 'c1', 
    category: 'filter', 
    name: 'Ceramic Rings Filter Bio-Media 1kg', 
    price: 9.99, 
    rating: 4.9, 
    isNew: false,
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=2,6',
    tags: ['filter', 'media', 'ceramic-rings', 'bio-media', 'bacteria', '1kg']
  },
  { 
    id: 'c2', 
    category: 'filter', 
    name: 'Activated Carbon Filter Media Pellets', 
    price: 8.49, 
    rating: 4.6, 
    isNew: false,
    image: 'https://images.unsplash.com/photo-1584438784894-089d6a128f3e?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=6,10',
    tags: ['filter', 'media', 'activated-carbon', 'chemical-filtration', 'pellets']
  },
  { 
    id: 'c3', 
    category: 'filter', 
    name: 'High Porosity Bio-Balls Media 50pcs', 
    price: 11.99, 
    rating: 4.8, 
    isNew: true,
    image: 'https://images.unsplash.com/photo-1595246140625-573b715d11dc?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=1,5',
    tags: ['filter', 'media', 'bio-balls', 'high-porosity', 'bacteria', '50pcs']
  },
  
  // Rocks
  { 
    id: 'r1', 
    category: 'rocks', 
    name: 'Premium Dragon Stone Rock 2kg', 
    price: 12.99, 
    rating: 4.9, 
    isNew: false,
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=4,8',
    tags: ['rock', 'stone', 'dragon-stone', 'aquascaping', 'natural', '2kg']
  },
  { 
    id: 'r2', 
    category: 'rocks', 
    name: 'Seiryu Aquascaping Stone Pack 3kg', 
    price: 19.99, 
    rating: 4.8, 
    isNew: false,
    image: 'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=8,12',
    tags: ['rock', 'stone', 'seiryu', 'aquascaping', 'hardscape', '3kg']
  },
  { 
    id: 'r3', 
    category: 'rocks', 
    name: 'Polished Ocean River Pebbles Mix 2kg', 
    price: 7.49, 
    rating: 4.4, 
    isNew: true,
    image: 'https://images.unsplash.com/photo-1505244208262-190d34b07980?auto=format&fit=crop&w=600&q=80',
    video: '/preview.mp4#t=3,7',
    tags: ['rock', 'pebbles', 'river-pebbles', 'polished', 'decor', '2kg']
  }
];

const seedProducts = async () => {
  try {
    const connString = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ka_aquatic';
    await mongoose.connect(connString);
    console.log('Seed: Connected to MongoDB.');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Seed: Deleted existing products.');

    // Insert new products
    const seeded = await Product.insertMany(PRODUCTS);
    console.log(`Seed: Successfully seeded ${seeded.length} products into the database.`);

    mongoose.connection.close();
    console.log('Seed: MongoDB connection closed.');
    process.exit(0);
  } catch (error) {
    console.error('Seed: Error seeding products database:', error);
    process.exit(1);
  }
};

seedProducts();
