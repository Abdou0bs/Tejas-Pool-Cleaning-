import { BusinessInfo } from './types';
import { 
  Filter, 
  Waves, 
  Droplets, 
  Brush, 
  Search, 
  Wind 
} from 'lucide-react';

export const BUSINESS_INFO: BusinessInfo = {
  name: "Tejas Pool Cleaning Services",
  address: "4315 Esmond Dr, Odessa, TX 79762",
  fullAddress: "4315 Esmond Dr, Odessa, TX 79762, United States",
  phone: "+1 432-257-1785",
  hours: {
    "Monday": "10:00 AM – 5:00 PM",
    "Tuesday": "10:00 AM – 5:00 PM",
    "Wednesday": "10:00 AM – 5:00 PM",
    "Thursday": "10:00 AM – 5:00 PM",
    "Friday": "10:00 AM – 5:00 PM",
    "Saturday": "Closed",
    "Sunday": "Closed"
  },
  facebookUrl: "https://www.facebook.com/share/1Bj3rXvuK9/",
  rating: 5.0,
  reviewCount: 117
};

export const SERVICES = [
  {
    title: "Filter Cleaning",
    description: "Deep cleaning of pool filters to ensure crystal clear water and optimal pump performance.",
    icon: Filter
  },
  {
    title: "Netting & Skimming",
    description: "Removal of leaves, bugs, and debris from the water surface.",
    icon: Wind
  },
  {
    title: "Tile Brushing",
    description: "Scrubbing waterline tiles to remove calcium buildup and algae.",
    icon: Brush
  },
  {
    title: "Vacuuming",
    description: " thorough vacuuming of the pool floor to remove sediment and dirt.",
    icon: Search
  },
  {
    title: "Wall Brushing",
    description: "Brushing walls and steps to prevent algae growth and keep surfaces smooth.",
    icon: Waves
  },
  {
    title: "Water Treatment",
    description: "Professional chemical balancing to keep your pool safe and sanitary.",
    icon: Droplets
  }
];

export const PRODUCTS = [
  "Chlorine Tabs",
  "Powder Chlorine",
  "Algae Killers",
  "Pool Pumps",
  "Pool Filters",
  "Chemical Buckets"
];