"use client";

import {
  Banknote,
  CreditCard,
  Landmark,
  Wallet,
} from "lucide-react";

export const AccountIcon = ({ type, size, color }) => {
  switch (type) {
    case "Cash":
      return <Banknote size={size} color={color} />;
      break;
    case "General":
      return <Wallet size={size} color={color} />;
      break;
    case "Credit Card":
      return <CreditCard size={size} color={color} />;
      break;
    case "Bank Account":
      return <Landmark size={size} color={color} />;
      break;
  }
};
