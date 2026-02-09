// Blog post types
export interface BlogPostFrontmatter {
  title: string;
  description: string;
  date: string;
  author?: string;
  tags?: string[];
  image?: string;
  published?: boolean;
}

export interface BlogPost {
  slug: string;
  frontmatter: BlogPostFrontmatter;
  content: string;
}

export interface BlogPostMeta {
  slug: string;
  frontmatter: BlogPostFrontmatter;
}

// Product types (for future webshop)
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  images: string[];
  category?: string;
  inStock: boolean;
  quantity?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  total: number;
}
