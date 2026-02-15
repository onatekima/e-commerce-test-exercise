"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import styled from "styled-components";
import type { Product } from "../../lib/products";
import ProductsFilters from "./ProductsFilters";
import ProductsGrid from "./ProductsGrid";

type Props = {
  products: Product[];
  categories: string[];
  initialSearch?: string;
  initialCategory?: string;
  initialSort?: string;
};

export type SortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "rating-desc"
  | "title-asc";

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export default function ProductsView({
  products,
  categories,
  initialSearch,
  initialCategory,
  initialSort,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(initialSearch ?? "");
  const [category, setCategory] = useState(initialCategory ?? "all");
  const [sort, setSort] = useState<SortOption>(
    (initialSort as SortOption) ?? "featured"
  );

  const categoryOptions = useMemo(() => {
    const unique = new Set(categories);
    const sorted = Array.from(unique).sort();
    return ["all", ...sorted];
  }, [categories]);

  useEffect(() => {
    setSearch(initialSearch ?? "");
    setCategory(initialCategory ?? "all");
    setSort((initialSort as SortOption) ?? "featured");
  }, [initialSearch, initialCategory, initialSort]);

  const applyParams = (next: {
    search?: string;
    category?: string;
    sort?: string;
  }) => {
    const params = new URLSearchParams(searchParams.toString());

    if (next.search) {
      params.set("search", next.search);
    } else {
      params.delete("search");
    }

    if (next.category && next.category !== "all") {
      params.set("category", next.category);
    } else {
      params.delete("category");
    }

    if (next.sort && next.sort !== "featured") {
      params.set("sort", next.sort);
    } else {
      params.delete("sort");
    }

    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  };

  return (
    <Section>
      <ProductsFilters
        search={search}
        category={category}
        sort={sort}
        categories={categoryOptions}
        onSearchChange={(value) => {
          setSearch(value);
          if (value === "") {
            applyParams({ search: "", category, sort });
          }
        }}
        onSearchSubmit={(value) =>
          applyParams({
            search: value.trim(),
            category,
            sort,
          })
        }
        onCategoryChange={(value) => {
          setCategory(value);
          applyParams({ search, category: value, sort });
        }}
        onSortChange={(value) => {
          setSort(value);
          applyParams({ search, category, sort: value });
        }}
      />
      <ProductsGrid products={products} />
    </Section>
  );
}
