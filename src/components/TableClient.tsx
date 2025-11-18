'use client';

import { useEffect, useMemo, useState } from "react";
import { createListCollection } from "@chakra-ui/react";
import { VoterRegistrationResponse } from "@/types/voters";
import { MultiSelectStates } from "@/components/MultiSelectStates";
import { PaginationControls } from "@/components/PaginationControls";
import { MobileSortSelect } from "@/components/MobileSortSelect";
import {
  desktopOnly,
  mobileCard,
  mobileCardList,
  mobileOnly,
  tableLayout,
} from "../../styled-system/recipes";

type TableClientProps = {
  data: VoterRegistrationResponse;
  initialPageSize?: number;
};

const SORTABLE_FIELDS = [
  "State",
  "DeadlineInPerson",
  "DeadlineByMail",
  "DeadlineOnline",
] as const;
type SortField = (typeof SORTABLE_FIELDS)[number];

const SORT_LABELS: Record<SortField, string> = {
  State: "State",
  DeadlineInPerson: "Deadline (In Person)",
  DeadlineByMail: "Deadline (By Mail)",
  DeadlineOnline: "Deadline (Online)",
};

const SORT_DIRECTIONS = ["asc", "desc"] as const;
type SortDirection = (typeof SORT_DIRECTIONS)[number];

const isSortField = (value: string): value is SortField => {
  return SORTABLE_FIELDS.includes(value as SortField);
};

const isSortDirection = (value: string): value is SortDirection => {
  return SORT_DIRECTIONS.includes(value as SortDirection);
};

export default function TableClient({ data, initialPageSize }: TableClientProps) {
  const [sortField, setSortField] = useState<string>("State");
  const [sortDirection, setSortDirection] = useState<string>("asc");
  const [selectedStates, setSelectedStates] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize ?? 10);
  const isSuccess = data?.success ?? false;
  const registrations = data?.data ?? [];
  const errorMessage = data?.error;

  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    setPage(1);
  };

  const prev = () => {
    setPage((p) => Math.max(p - 1, 1));
  };

  const next = () => {
    setPage((p) =>
      p < totalPages ? p + 1 : p
    );
  };

  if (!isSuccess) {
    return (
      <p>{errorMessage ?? "Failed to load voter registration data. Please try again later."}</p>
    );
  }

  if (registrations.length === 0) {
    return <p>No voter registration data available.</p>;
  }

  const sortOptions = useMemo(() => {
    return createListCollection({
      items: SORTABLE_FIELDS.map((field) => ({
        label: SORT_LABELS[field],
        value: field,
      })),
    });
  }, []);

  const availableStates = useMemo(() => {
    return Array.from(
      new Set(registrations.map((registration) => registration.State)),
    ).sort(
      (a, b) => a.localeCompare(b),
    );
  }, [registrations]);

  useEffect(() => {
    setSelectedStates(availableStates);
  }, [availableStates]);

  const validSelectedStates = useMemo(() => {
    const intersection = selectedStates.filter((state) =>
      availableStates.includes(state),
    );
    return intersection.length > 0 ? intersection : availableStates;
  }, [availableStates, selectedStates]);

  const safeField = isSortField(sortField) ? sortField : "State";
  const safeDirection = isSortDirection(sortDirection) ? sortDirection : "asc";

  const filteredData = useMemo(() => {
    const allowedStates = new Set(validSelectedStates);
    return registrations.filter((registration) =>
      allowedStates.has(registration.State),
    );
  }, [registrations, validSelectedStates]);

  const sortedData = useMemo(() => {
    const sorted = [...filteredData];
    const directionMultiplier = safeDirection === "asc" ? 1 : -1;

    sorted.sort((a, b) => {
      const valueA = a[safeField] ?? "";
      const valueB = b[safeField] ?? "";

      return valueA.localeCompare(valueB) * directionMultiplier;
    });

    return sorted;
  }, [filteredData, safeField, safeDirection]);

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [page, pageSize, sortedData]);

  const totalPages = Math.max(1, Math.ceil(sortedData.length / pageSize));

  useEffect(() => {
    setPage((prevPage) => {
      if (prevPage > totalPages) {
        return totalPages;
      }
      if (prevPage < 1) {
        return 1;
      }
      return prevPage;
    });
  }, [totalPages]);

  const handleSort = (field: SortField) => {
    if (safeField === field) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
      return;
    }

    setSortField(field);
    setSortDirection("asc");
  };

  const renderSortIndicator = (field: SortField) => {
    if (safeField !== field) {
      return "↕";
    }

    return safeDirection === "asc" ? "▲" : "▼";
  };

  return (
    <>
      <div>
        <MultiSelectStates
          selectedStates={selectedStates}
          setSelectedStates={setSelectedStates}
        />
      </div>
      <PaginationControls
        page={page}
        totalPages={totalPages}
        pageSize={pageSize}
        setPageSize={handlePageSizeChange}
        prev={prev}
        next={next}
      />
      <div className={desktopOnly()}>
        <table className={tableLayout()}>
          <thead>
            <tr>
              <th>
                <button type="button" onClick={() => handleSort("State")}>
                  State {renderSortIndicator("State")}
                </button>
              </th>
              <th>
                <button
                  type="button"
                  onClick={() => handleSort("DeadlineInPerson")}
                >
                  Deadline (In Person) {renderSortIndicator("DeadlineInPerson")}
                </button>
              </th>
              <th>
                <button
                  type="button"
                  onClick={() => handleSort("DeadlineByMail")}
                >
                  Deadline (By Mail) {renderSortIndicator("DeadlineByMail")}
                </button>
              </th>
              <th>
                <button
                  type="button"
                  onClick={() => handleSort("DeadlineOnline")}
                >
                  Deadline (Online) {renderSortIndicator("DeadlineOnline")}
                </button>
              </th>
              <th>Election Day Registration</th>
              <th>Online Registration Link</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((registration) => (
              <tr key={registration.State}>
                <td>{registration.State}</td>
                <td>{registration.DeadlineInPerson}</td>
                <td>{registration.DeadlineByMail}</td>
                <td>{registration.DeadlineOnline}</td>
                <td>{registration.ElectionDayRegistration}</td>
                <td>
                  {registration.OnlineRegistrationLink ? (
                    <a
                      href={registration.OnlineRegistrationLink}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Link
                    </a>
                  ) : (
                    "N/A"
                  )}
                </td>
                <td>{registration.Description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={mobileOnly()}>
        <MobileSortSelect
          sortOptions={sortOptions}
          value={safeField}
          onChange={(next) => handleSort(next as SortField)}
        />
        <div className={mobileCardList()}>
          {paginated.map((registration) => (
            <div key={registration.State} className={mobileCard()}>
              <strong>{registration.State}</strong>
              <span>
                Deadline (In Person): {registration.DeadlineInPerson || "N/A"}
              </span>
              <span>
                Deadline (By Mail): {registration.DeadlineByMail || "N/A"}
              </span>
              <span>
                Deadline (Online): {registration.DeadlineOnline || "N/A"}
              </span>
              <span>
                Election Day Registration:{" "}
                {registration.ElectionDayRegistration || "N/A"}
              </span>
              <span>
                Online Registration Link:{" "}
                {registration.OnlineRegistrationLink ? (
                  <a
                    href={registration.OnlineRegistrationLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Link
                  </a>
                ) : (
                  "N/A"
                )}
              </span>
              <span>{registration.Description}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
