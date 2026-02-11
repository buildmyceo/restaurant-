export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  tags?: string[];
}

export interface MenuCategory {
  title: string;
  items: MenuItem[];
}

export interface Review {
  id: string;
  author: string;
  role: string; // e.g., "Food Critic", "Event Planner"
  quote: string;
}

export interface DishHighlight {
  id: string;
  title: string;
  description: string;
  image: string;
}