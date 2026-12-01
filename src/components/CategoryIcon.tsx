import React from 'react';
import {
  Award,
  Banknote,
  Briefcase,
  Coffee,
  CreditCard,
  Gamepad2,
  Gift,
  HeartPulse,
  Home,
  Laptop,
  MessageCircle,
  Package,
  RotateCcw,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  TrainFront,
  TrendingUp,
  Utensils,
  Wallet,
} from 'lucide-react';

export interface CategoryIconProps {
  readonly name: string;
  readonly className?: string;
  readonly strokeWidth?: number;
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  Utensils,
  Coffee,
  TrainFront,
  ShoppingCart,
  Home,
  Gamepad2,
  Smartphone,
  HeartPulse,
  Briefcase,
  Award,
  TrendingUp,
  Laptop,
  Gift,
  RotateCcw,
  Package,
  Wallet,
  MessageCircle,
  ShieldCheck,
  CreditCard,
  Banknote,
};

export const CategoryIcon: React.FC<CategoryIconProps> = ({
  name,
  className = 'w-5 h-5',
  strokeWidth = 2,
}) => {
  const IconComponent = ICON_MAP[name] ?? Wallet;
  return <IconComponent className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
};

export default CategoryIcon;
