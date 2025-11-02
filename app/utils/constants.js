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

export const ACCOUNT_FILTER_OPTIONS = [
  { label: "Default", value: "default" },
  { label: "A-Z", value: "a-z" },
  { label: "Z-A", value: "z-a" },
  { label: "Balance (lowest first)", value: "balanceLowest" },
  { label: "Balance (highest first)", value: "balanceHighest" },
];

export const PAGE_URLS = [
  { title: "Dashboard", url: "/dashboard" },
  { title: "Accounts", url: "/accounts" },
  { title: "Records", url: "/records" },
  // { title: "Analytics", url: "/" },
  // { title: "Imports", url: "/" },
];

export const RECORDS_SORT_OPTIONS = [
  { label: "Default", value: "default" },
  { label: "Time (newest first)", value: "timeNewest" },
  { label: "Time (oldest first)", value: "timeOldest" },
  { label: "Amount (lowest first)", value: "amountLowest" },
  { label: "Amount (highest first)", value: "amountHighest" },
];

export const ACCOUNT_TYPES = [
  {
    label: "Cash",
    value: "Cash",
    icon: <Banknote />,
  },
  {
    label: "General",
    value: "General",
    icon: <Wallet />,
  },
  {
    label: "Credit Card",
    value: "Credit Card",
    icon: <CreditCard />,
  },
  {
    label: "Bank Account",
    value: "Bank Account",
    icon: <Landmark />,
  },
];

export const CURRENCY = [
  {
    label: "PKR",
    value: "PKR",
  },
];

export const ACCOUNT_COLORS = [
  { value: "#26c6da" },
  { value: "#0097a7" },
  { value: "#0d47a1" },
  { value: "#1565c0" },
  { value: "#039be5" },
  { value: "#64b5f6" },
  { value: "#ff6f00" },
  { value: "#ffa000" },
  { value: "#ffb300" },
  { value: "#ce9600" },
  { value: "#8d6e63" },
  { value: "#6d4c41" },
  { value: "#d32f2f" },
  { value: "#ff1744" },
  { value: "#f44336" },
  { value: "#ec407a" },
  { value: "#ad1457" },
  { value: "#6a1b9a" },
  { value: "#ab47bc" },
  { value: "#ba68c8" },
  { value: "#00695c" },
  { value: "#00897b" },
  { value: "#4db6ac" },
  { value: "#2e7d32" },
  { value: "#43a047" },
  { value: "#64dd17" },
  { value: "#212121" },
  { value: "#5f7c8a" },
  { value: "#455a64" },
  { value: "#607d8b" },
  { value: "#90a4ae" },
];

export const RECORD_CATEGORIES = [
  {
    label: "Food & Beverages",
    value: "food-beverages",
    icon: "Utensils",
    color: "#f44336",
    children: [
      {
        label: "Bar, cafe",
        value: "bar-cafe",
      },
      {
        label: "Groceries",
        value: "groceries",
      },
      {
        label: "Restaurant, fast-food",
        value: "restaurant-fastfood",
      },
    ],
  },
  {
    label: "Shopping",
    value: "shopping",
    icon: "ShoppingBag",
    color: "#4fc3f7",
    children: [
      {
        label: "Clothes & Footwear",
        value: "clothes-footwear",
      },
      {
        label: "Drug-store, chemist",
        value: "drugstore-chemist",
      },
      {
        label: "Electronics, accessories",
        value: "electronics-accessories",
      },
      {
        label: "Gifts, joy",
        value: "gifts-joy",
      },
      {
        label: "Health and beauty",
        value: "health-beauty",
      },
      {
        label: "Home, garden",
        value: "home-garden",
      },
      {
        label: "Jewels, accessories",
        value: "jewels-accessories",
      },
      {
        label: "Kids",
        value: "kids",
      },
      {
        label: "Leisure time",
        value: "leisure-time",
      },
      {
        label: "Pets, animals",
        value: "pets-animals",
      },
      {
        label: "Stationery, tools",
        value: "stationery-tools",
      },
    ],
  },
  {
    label: "Housing",
    value: "housing",
    icon: "House",
    color: "#ffa726",
    children: [
      {
        label: "Energy, utilities",
        value: "energy-utilities",
      },
      {
        label: "Maintenance, repairs",
        value: "maintenance-repairs",
      },
      {
        label: "Mortgage",
        value: "mortgage",
      },
      {
        label: "Property insurance",
        value: "property-insurance",
      },
      {
        label: "Rent",
        value: "rent",
      },
      {
        label: "Services",
        value: "services",
      },
    ],
  },
  {
    label: "Transportation",
    value: "transportation",
    icon: "TrainFront",
    color: "#78909c",
    children: [
      {
        label: "Business trips",
        value: "business-trips",
      },
      {
        label: "Long distance",
        value: "long-distance",
      },
      {
        label: "Public transport",
        value: "public-transport",
      },
      {
        label: "Taxi",
        value: "taxi",
      },
    ],
  },
  {
    label: "Vehicle",
    value: "vehicle",
    icon: "CarFront",
    color: "#aa00ff",
    children: [
      {
        label: "Fuel",
        value: "fuel",
      },
      {
        label: "Leasing",
        value: "leasing",
      },
      {
        label: "Parking",
        value: "parking",
      },
      {
        label: "Rentals",
        value: "rentals",
      },
      {
        label: "Vehicle insurance",
        value: "vehicle-insurance",
      },
      {
        label: "Vehicle maintenance",
        value: "vehicle-maintenance",
      },
    ],
  },
  {
    label: "Life & Entertainment",
    value: "life-entertainment",
    icon: "PersonStanding",
    color: "#64dd17",
    children: [
      {
        label: "Active sport, fitness",
        value: "activesport-fitness",
      },
      {
        label: "Alcohol, tobacco",
        value: "alcohol-tobacco",
      },
      {
        label: "Books, audio, subscriptions",
        value: "books-audio-subscriptions",
      },
      {
        label: "Charity, gifts",
        value: "charity-gifts",
      },
      {
        label: "Culture, sport events",
        value: "culture-sportevents",
      },
      {
        label: "Education, development",
        value: "education-development",
      },
      {
        label: "Health care, doctor",
        value: "healthcare-doctor",
      },
      {
        label: "Hobbies",
        value: "hobbies",
      },
      {
        label: "Holiday, trips, hotels",
        value: "holiday-trips-hotels",
      },
      {
        label: "Life events",
        value: "life-events",
      },
      {
        label: "Lottery, gambling",
        value: "lottery-gambling",
      },
      {
        label: "TV, Streaming",
        value: "tv-streaming",
      },
      {
        label: "Wellness, beauty",
        value: "wellness-beauty",
      },
    ],
  },
  {
    label: "Communications, PC",
    value: "communications-pc",
    icon: "MonitorCog",
    color: "#536dfe",
    children: [
      {
        label: "Internet",
        value: "internet",
      },
      {
        label: "Postal services",
        value: "postal-services",
      },
      {
        label: "Software, apps, games",
        value: "software-apps-games",
      },
      {
        label: "Telephone, mobile phone",
        value: "telephone-mobilephone",
      },
    ],
  },
  {
    label: "Financial expenses",
    value: "financial-expenses",
    icon: "Coins",
    color: "#00bfa5",
    children: [
      {
        label: "Advisory",
        value: "advisory",
      },
      {
        label: "Charges, Fees",
        value: "charges-fees",
      },
      {
        label: "Child Support",
        value: "child-support",
      },
      {
        label: "Fines",
        value: "fines",
      },
      {
        label: "Insurances",
        value: "insurances",
      },
      {
        label: "Loans, interests",
        value: "loans-interests",
      },
      {
        label: "Taxes",
        value: "taxes",
      },
    ],
  },
  {
    label: "Investments",
    value: "investments",
    icon: "ChartCandlestick",
    color: "#ff4081",
    children: [
      {
        label: "Collections",
        value: "collections",
      },
      {
        label: "Financial investments",
        value: "financial-investments",
      },
      {
        label: "Realty",
        value: "realty",
      },
      {
        label: "Savings",
        value: "savings",
      },
      {
        label: "Vehicles, chattels",
        value: "vehicles-chattels",
      },
    ],
  },
  {
    label: "Income",
    value: "income",
    icon: "Wallet",
    color: "#fbc02d",
    children: [
      {
        label: "Checks, coupons",
        value: "checks-coupons",
      },
      {
        label: "Dues & grants",
        value: "dues-grants",
      },
      {
        label: "Gifts",
        value: "gifts",
      },
      {
        label: "Interests, dividends",
        value: "interests-dividends",
      },
      {
        label: "Lending, renting",
        value: "lending-renting",
      },
      {
        label: "Lottery, gambling",
        value: "lottery-gambling",
      },
      {
        label: "Refunds (tax, purchase)",
        value: "refunds-tax-purchase",
      },
      {
        label: "Rental income",
        value: "rental-income",
      },
      {
        label: "Sale",
        value: "sale",
      },
      {
        label: "Wage, invoices",
        value: "wage-invoices",
      },
    ],
  },
  {
    label: "Others",
    value: "others",
    icon: "MenuIcon",
    color: "#9e9e9e",
    children: [
      {
        label: "Missing",
        value: "missing",
      },
    ],
  },
];

export const ICONS_LIST = [
  { icon: Banknote, value: "Banknote" },
  { icon: CarFront, value: "CarFront" },
  { icon: ChartCandlestick, value: "ChartCandlestick" },
  { icon: Coins, value: "Coins" },
  { icon: CreditCard, value: "CreditCard" },
  { icon: House, value: "House" },
  { icon: Landmark, value: "Landmark" },
  { icon: MenuIcon, value: "MenuIcon" },
  { icon: MonitorCog, value: "MonitorCog" },
  { icon: PersonStanding, value: "PersonStanding" },
  { icon: TrainFront, value: "TrainFront" },
  { icon: Utensils, value: "Utensils" },
  { icon: Wallet, value: "Wallet" },
  { icon: Home, value: "Home" },
  { icon: Coffee, value: "Coffee" },
  { icon: CreditCard, value: "CreditCard" },
  { icon: DollarSign, value: "DollarSign" },
  { icon: ShoppingBag, value: "ShoppingBag" },
  { icon: ShoppingCart, value: "ShoppingCart" },
  { icon: Briefcase, value: "Briefcase" },
  { icon: Calendar, value: "Calendar" },
  { icon: Bus, value: "Bus" },
  { icon: Plane, value: "Plane" },
  { icon: MapPin, value: "MapPin" },
  { icon: Phone, value: "Phone" },
  { icon: Mail, value: "Mail" },
  { icon: MessageSquare, value: "MessageSquare" },
  { icon: Clock, value: "Clock" },
  { icon: Gift, value: "Gift" },
  { icon: Heart, value: "Heart" },
  { icon: Music, value: "Music" },
  { icon: Film, value: "Film" },
  { icon: Book, value: "Book" },
  { icon: Thermometer, value: "Thermometer" },
  { icon: Camera, value: "Camera" },
  { icon: Hospital, value: "Hospital" },
];
