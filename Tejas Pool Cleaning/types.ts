import React from 'react';

export interface ServiceItem {
  title: string;
  description: string;
  icon: React.ElementType;
}

export interface ProductItem {
  name: string;
  description: string;
}

export interface BusinessInfo {
  name: string;
  address: string;
  fullAddress: string;
  phone: string;
  hours: { [key: string]: string };
  facebookUrl: string;
  reviewCount: number;
  rating: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}