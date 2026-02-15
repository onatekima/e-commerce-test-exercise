export type Product = {
  id: number;
  title: string;
  category: string;
  price: number;
  rating: number;
  stock: number;
  brand?: string;
  thumbnail: string;
};

type ProductsResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

const PRODUCTS_URL = "https://dummyjson.com/products?limit=100";
const CATEGORIES_URL = "https://dummyjson.com/products/categories";

export type ProductsQuery = {
  search?: string;
  category?: string;
};

function buildProductsUrl(query?: ProductsQuery) {
  if (query?.search) {
    return `https://dummyjson.com/products/search?q=${query.search}`;
  }

  if (query?.category) {
    return `https://dummyjson.com/products/category/${query.category}`;
  }

  return PRODUCTS_URL;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

export async function getProducts(query?: ProductsQuery): Promise<Product[]> {
  const response = await fetch(buildProductsUrl(query), {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch products.");
  }

  const data: ProductsResponse = await response.json();
  console.log(data.total);
  return data.products ?? [];
}

export async function getProduct(id: string | number): Promise<Product> {
  const response = await fetch(`https://dummyjson.com/products/${id}`, {
    next: { revalidate: 600 },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch product.");
  }

  return response.json();
}

export async function getCategories(): Promise<string[]> {
  const response = await fetch(CATEGORIES_URL, {
    next: { revalidate: 3000 },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch categories.");
  }

  const data = await response.json();

  if (isStringArray(data)) {
    return data;
  }

  if (!Array.isArray(data)) return [];

  return data
    .map((item) => item?.name ?? "")
    .filter(Boolean);
}
