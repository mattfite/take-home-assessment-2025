"use client";

import { Portal, Select, createListCollection } from "@chakra-ui/react";
import {
  paginationContainer,
  pagination,
  paginationButton,
} from "../../styled-system/recipes";

interface PaginationControlsProps {
  page: number;
  totalPages: number;

  pageSize: number;
  setPageSize: (n: number) => void;

  prev: () => void;
  next: () => void;
}

export function PaginationControls({
  page,
  totalPages,
  pageSize,
  setPageSize,
  prev,
  next,
}: PaginationControlsProps) {
  return (
    <div className={paginationContainer()}>
      {/* Pagination */}
      <div className={pagination()}>
        <button
          className={paginationButton()}
          disabled={page === 1}
          onClick={prev}
        >
          Prev
        </button>

        <span className="text-sm">
          Page {page} of {totalPages}
        </span>

        <button
          className={paginationButton()}
          disabled={page === totalPages}
          onClick={next}
        >
          Next
        </button>
      </div>

      {/* Page size selector */}
      <Select.Root
        size="sm"
        width="200px"
        collection={createListCollection({
          items: [
            { label: "10 per page", value: "10" },
            { label: "25 per page", value: "25" },
            { label: "50 per page", value: "50" },
            { label: "100 per page", value: "100" },
          ],
        })}
        value={[String(pageSize)]}
        onValueChange={(details) => {
          const newSize = Number(details.value[0]);
          if (!Number.isNaN(newSize)) {
            setPageSize(newSize);
            // Reset to first page
            prev(); // Optional: or setPage(1) from caller
          }
        }}
      >
        <Select.HiddenSelect />
        <Select.Label>Page size</Select.Label>

        <Select.Control>
          <Select.Trigger>
            <Select.ValueText placeholder="Page size" />
          </Select.Trigger>

          <Select.IndicatorGroup>
            <Select.Indicator />
          </Select.IndicatorGroup>
        </Select.Control>

        <Portal>
          <Select.Positioner>
            <Select.Content>
              <Select.Item item={{ label: "10 per page", value: "10" }}>
                10 per page
                <Select.ItemIndicator />
              </Select.Item>
              <Select.Item item={{ label: "25 per page", value: "25" }}>
                25 per page
                <Select.ItemIndicator />
              </Select.Item>
              <Select.Item item={{ label: "50 per page", value: "50" }}>
                50 per page
                <Select.ItemIndicator />
              </Select.Item>
              <Select.Item item={{ label: "100 per page", value: "100" }}>
                100 per page
                <Select.ItemIndicator />
              </Select.Item>
            </Select.Content>
          </Select.Positioner>
        </Portal>
      </Select.Root>
    </div>
  );
}