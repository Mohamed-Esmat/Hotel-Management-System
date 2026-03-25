import { useState, useMemo } from "react";

interface UsePaginationProps {
  data: any[];
  itemsPerPage?: number;
}

interface UsePaginationReturn {
  currentPage: number;
  totalPages: number;
  paginatedData: any[];
  setCurrentPage: (page: number) => void;
  nextPage: () => void;
  previousPage: () => void;
  canNextPage: boolean;
  canPreviousPage: boolean;
  startIndex: number;
  endIndex: number;
  totalItems: number;
}

export function usePagination({
  data,
  itemsPerPage = 10,
}: UsePaginationProps): UsePaginationReturn {
  const [currentPage, setCurrentPage] = useState(1);

  const paginationData = useMemo(() => {
    const totalItems = data.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
    const paginatedData = data.slice(startIndex, endIndex);

    return {
      totalItems,
      totalPages,
      startIndex,
      endIndex,
      paginatedData,
    };
  }, [data, currentPage, itemsPerPage]);

  const setPage = (page: number) => {
    const newPage = Math.max(1, Math.min(page, paginationData.totalPages));
    setCurrentPage(newPage);
  };

  const nextPage = () => {
    setPage(currentPage + 1);
  };

  const previousPage = () => {
    setPage(currentPage - 1);
  };

  const canNextPage = currentPage < paginationData.totalPages;
  const canPreviousPage = currentPage > 1;

  return {
    currentPage,
    totalPages: paginationData.totalPages,
    paginatedData: paginationData.paginatedData,
    setCurrentPage: setPage,
    nextPage,
    previousPage,
    canNextPage,
    canPreviousPage,
    startIndex: paginationData.startIndex,
    endIndex: paginationData.endIndex,
    totalItems: paginationData.totalItems,
  };
}
