export interface Products {
    _id: string,
    name: string,
    price: number,
    description: string,
    category: string,
    image: string,
    rating: number,
    reviews: number,
    features: string[],
    inStock: boolean,
    originalPrice?: number,
    quantity: number,
    shortdescription: string
}

export interface ProductFormData {
    name: string,
    category: string,
    price: string,
    quantity: string,
    features: string,
    description: string,
    inStock: boolean,
    image: string,
    shortdescription : string
}

export interface loginadmin {
    email: string,
    password: string
}

export interface LoginResponse {
    token: string,
    user: {
        email: string,
        role: string,
        _id: string
    },
    message: string
}

export interface User {
    _id: string,
    name: string,
    email: string,
    role: string,
    status: string,
    joinDate: string,
    orders: number,
    totalSpent: number,
    createdAt: string,
    address: string,
    number: string,
    userimage: string,
    user: string
}

export interface PaginationProps {
  currentPage: number
  totalPages: number
  totalItems: number
  indexOfFirstItem: number
  indexOfLastItem: number
  itemName: string
  onPageChange: (page: number) => void
  onNext: () => void
  onPrev: () => void
}

export interface PaginationHookProps {
  data: any[]
  itemsPerPage?: number
  itemName: string
}


// order
 
export interface Product {
  _id: string;
  name: string;
  price: number;
  image: string;
}

export interface OrderProduct {
  productId: Product;
  quantity: number;
  price: number;
}

export interface Order {
  _id: string;
  products: OrderProduct[];
  totalAmount: number;
  status: string;
  createdAt: string;
  shippingAddress: {
    fullName: string;
    address: string;
    city: string;
    postalCode: string;
    phone: string;
  };
}
export interface DashboardData {
  stats: {
    totalOrders: number;
    totalRevenue: number;
    totalUsers: number;
    totalProducts: number;
  };
  recentOrders: {
    id: string;
    customer: string;
    amount: number;
    status: "confirmed" | "cancelled" | "pending";
    date: string; // ISO date string
  }[];
  topProducts: {
    name: string;
    sales: number;
    revenue: number;
  }[];
}


export interface Product {
  _id: string;
  name: string;
  price: number;
  image: string;
}

export interface OrderProduct {
  productId: Product;
  quantity: number;
  price: number;
}

export interface Order {
  _id: string;
  userId: {
    _id: string;
    name: string;
    email: string;
  };
  products: OrderProduct[];
  totalAmount: number;
  status: string;
  createdAt: string;
  shippingAddress: {
    fullName: string;
    address: string;
    city: string;
    postalCode: string;
    phone: string;
  };
}
