"use client";
import {
  Banknote,
  Book,
  Briefcase,
  Bus,
  Calendar,
  Camera,
  CarFront,
  ChartCandlestick,
  Clock,
  Coffee,
  Coins,
  CreditCard,
  DollarSign,
  Film,
  Gift,
  Heart,
  Home,
  Hospital,
  House,
  Landmark,
  Mail,
  MapPin,
  MenuIcon,
  MessageSquare,
  MonitorCog,
  Music,
  PersonStanding,
  Phone,
  Plane,
  ShoppingBag,
  ShoppingCart,
  Thermometer,
  TrainFront,
  Utensils,
  Wallet,
} from "lucide-react";
import { useSelector } from "react-redux";

const iconLookup = {
  Banknote,
  CarFront,
  ChartCandlestick,
  Coins,
  CreditCard,
  House,
  Landmark,
  MenuIcon,
  MonitorCog,
  PersonStanding,
  TrainFront,
  Utensils,
  Wallet,
  Home,
  Coffee,
  CreditCard,
  DollarSign,
  ShoppingBag,
  ShoppingCart,
  Briefcase,
  Calendar,
  Bus,
  Plane,
  MapPin,
  Phone,
  Mail,
  MessageSquare,
  Clock,
  Gift,
  Heart,
  Music,
  Film,
  Book,
  Thermometer,
  Camera,
  Hospital,
};

const recordIconsStyles = {
  width: "35px",
  height: "35px",
  display: "grid",
  placeItems: "center",
};

const RecordIcon = ({ type }) => {
  const { userCategories } = useSelector((state) => state.records);
  const matchingCategory = userCategories.find(({ value }) => value === type);

  if (matchingCategory) {
    const { icon, color } = matchingCategory;
    const IconComponent = iconLookup[icon];

    if (IconComponent) {
      return (
        <div
          style={{
            background: color,
            borderRadius: "100%",
            ...recordIconsStyles,
          }}
        >
          <IconComponent size={18} color="#fff" />
        </div>
      );
    }
  }

  return null;
};

export default RecordIcon;
