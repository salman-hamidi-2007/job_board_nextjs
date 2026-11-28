import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { publicRoutes } from "@/constants/routes";

interface OpportunityPaginationProps {
  page: number;
  totalPages: number;
  searchParams: Record<string, string | undefined>;
}

function buildHref(page: number, searchParams: Record<string, string | undefined>) {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(searchParams)) {
    if (value) {
      params.set(key, value);
    }
  }

  if (page > 1) {
    params.set("page", String(page));
  } else {
    params.delete("page");
  }

  const query = params.toString();
  return query ? `${publicRoutes.opportunities}?${query}` : publicRoutes.opportunities;
}

export function OpportunityPagination({
  page,
  totalPages,
  searchParams,
}: OpportunityPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <Pagination>
      <PaginationContent>
        {page > 1 ? (
          <PaginationItem>
            <PaginationPrevious href={buildHref(page - 1, searchParams)} text="قبلی" />
          </PaginationItem>
        ) : null}
        {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
          <PaginationItem key={pageNumber}>
            <PaginationLink
              href={buildHref(pageNumber, searchParams)}
              isActive={pageNumber === page}
            >
              {pageNumber.toLocaleString("fa-IR")}
            </PaginationLink>
          </PaginationItem>
        ))}
        {page < totalPages ? (
          <PaginationItem>
            <PaginationNext href={buildHref(page + 1, searchParams)} text="بعدی" />
          </PaginationItem>
        ) : null}
      </PaginationContent>
    </Pagination>
  );
}
