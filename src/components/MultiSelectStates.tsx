// src/components/multi_select_states.tsx
"use client";

import { Portal, Select, createListCollection } from "@chakra-ui/react";
import { states } from "@/lib/utils";

export function MultiSelectStates({
  selectedStates,
  setSelectedStates,
}: {
  selectedStates: string[];
  setSelectedStates: (s: string[]) => void;
}) {
  const stateCollection = createListCollection({
    items: [
      { label: "Select All", value: "__all" },
      { label: "Clear All", value: "__clear" },
      ...states.map((s) => ({ label: s, value: s })),
    ],
  });
  return (
    <Select.Root
      multiple
      collection={stateCollection}
      value={selectedStates}
      onValueChange={(details) => {
        const next = details.value;

        if (next.includes("__all")) {
          setSelectedStates(states);
          return;
        }

        if (next.includes("__clear")) {
          setSelectedStates([]);
          return;
        }

        setSelectedStates(next.filter(v => v !== "__all" && v !== "__clear"));
      }}
      size="sm"
      width="320px"
    >
      <Select.HiddenSelect />
      <Select.Label>Select states</Select.Label>
      <Select.Control>
        <Select.Trigger>
          <Select.ValueText placeholder="Select states" />
        </Select.Trigger>
        <Select.IndicatorGroup>
          <Select.Indicator />
        </Select.IndicatorGroup>
      </Select.Control>
      <Portal>
        <Select.Positioner>
          <Select.Content>
            {stateCollection.items.map((item) => (
              <Select.Item item={item} key={item.value}>
                {item.label}
                <Select.ItemIndicator />
              </Select.Item>
            ))}
          </Select.Content>
        </Select.Positioner>
      </Portal>
    </Select.Root>
  );
}