"use client";

import styled from "styled-components";
import { Input, Select } from "antd";
import { toTitleCase } from "../../lib/format";
import type { SortOption } from "./ProductsView";

type Props = {
  search: string;
  category: string;
  sort: SortOption;
  categories: string[];
  onSearchChange: (value: string) => void;
  onSearchSubmit: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: SortOption) => void;
};

const Filters = styled.div`
  display: grid;
  gap: 8px;
  grid-template-columns: minmax(200px, 1.5fr) repeat(2, minmax(150px, 1fr));
  align-items: center;
  margin-bottom: 16px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating-desc", label: "Rating: High to Low" },
  { value: "title-asc", label: "Name: A to Z" },
];

export default function ProductsFilters({
  search,
  category,
  sort,
  categories,
  onSearchChange,
  onSearchSubmit,
  onCategoryChange,
  onSortChange,
}: Props) {
  return (
    <Filters>
      <Input.Search
        placeholder="Search products"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        onSearch={onSearchSubmit}
        allowClear
      />
      <Select
        value={category}
        onChange={onCategoryChange}
        options={categories.map((item) => ({
          value: item,
          label: item === "all" ? "All categories" : toTitleCase(item),
        }))}
      />
      <Select value={sort} onChange={onSortChange} options={sortOptions} />
    </Filters>
  );
}
