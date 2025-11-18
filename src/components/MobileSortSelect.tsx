"use client";

import { Select, createListCollection, ListCollection } from "@chakra-ui/react";
import { mobileOnly } from "../../styled-system/recipes";

type SortOption = {
  label: string;
  value: string;
};

type MobileSortSelectProps = {
  sortOptions: ListCollection<SortOption>;
  value: string;
  onChange: (next: string) => void;
  className?: string;
};

export function MobileSortSelect({
  sortOptions,
  value,
  onChange,
  className = mobileOnly(),
}: MobileSortSelectProps) {
  return (
    <div className={className}>
      <Select.Root
        size="md"
        collection={sortOptions}
        value={[value]}
        onValueChange={(details) => {
          onChange(details.value[0]);
        }}
      >
        <Select.Label>Sort by</Select.Label>

        <Select.Trigger>
          <Select.ValueText placeholder="Choose sort option" />
        </Select.Trigger>

        <Select.Content>
          {sortOptions.items.map((item) => (
            <Select.Item key={item.value} item={item}>
              {item.label}
              <Select.ItemIndicator />
            </Select.Item>
          ))}
        </Select.Content>
      </Select.Root>
    </div>
  );
}