"use client";

import { useEffect } from "react";
import { CheckCircle } from "lucide-react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { Anchor } from "@/components/ui/anchor";
import { useGetTravelDealsInfo } from "@/lib/api-hooks";
import { FetchStatus, TravelDealsService } from "@/lib/enums";

type Props = {
  service: TravelDealsService;
  dateColumn?: "validity" | "posted";
};

// The feeds send "-" when a value is missing
const hasValue = (value?: string) =>
  !!value && !["", "-"].includes(value.trim());

export function TravelDealsTable({ service, dateColumn = "validity" }: Props) {
  const [fetchState, travelDealsInfo, getTravelDealsInfo] =
    useGetTravelDealsInfo(service);
  const { items: travelDeals, updatedAt, lastAvailableAt } = travelDealsInfo;
  const isPosted = dateColumn === "posted";
  const dateHeader = isPosted ? "Posted" : "Validity";

  useEffect(() => {
    getTravelDealsInfo();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [service]);

  if (fetchState === FetchStatus.Failure) {
    return null;
  }

  if (fetchState !== FetchStatus.Success) {
    return (
      <Table
        className="my-6 table-fixed"
        aria-busy="true"
        aria-label="Loading travel deals"
      >
        <TableCaption className="h-10 sm:h-5">
          <Skeleton className="mx-auto h-5 w-1/2" />
        </TableCaption>
        <TableHeader>
          <TableRow className="h-[48px]">
            <TableHead>Promotion</TableHead>
            <TableHead className="hidden text-right sm:table-cell sm:w-[220px]">
              {dateHeader}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: 3 }).map((_, index) => (
            <TableRow key={index} className="h-[112px] sm:h-[88px]">
              <TableCell className="align-top">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="mt-1 h-8 w-1/2" />
                <Skeleton className="mt-1 h-4 w-20 sm:hidden" />
              </TableCell>
              <TableCell className="hidden text-right align-top sm:table-cell">
                <Skeleton className="ml-auto h-4 w-28" />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  }

  if (travelDeals.length === 0) {
    return (
      <Alert className="my-6">
        <CheckCircle className="mt-1 h-4 w-4" />
        <AlertTitle className="leading-normal">
          {lastAvailableAt
            ? `Last travel deal was spotted on ${lastAvailableAt}.`
            : "No travel deals currently available."}
        </AlertTitle>
      </Alert>
    );
  }

  return (
    <Table className="my-6 table-fixed">
      <TableCaption className="h-10 sm:h-5">
        Last updated on {updatedAt}.
      </TableCaption>
      <TableHeader>
        <TableRow className="h-[48px]">
          <TableHead>Promotion</TableHead>
          <TableHead className="hidden text-right sm:table-cell sm:w-[220px]">
            {dateHeader}
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {travelDeals.map((travelDeal, index) => {
          const { title, description, link } = travelDeal;
          const date = isPosted ? travelDeal.postedAt : travelDeal.duration;

          return (
            <TableRow
              key={`${title}-${index}`}
              className="first:h-[112px] sm:first:h-[88px]"
            >
              <TableCell className="align-top font-medium">
                {link ? (
                  <Anchor href={link} isExternal>
                    {title}
                  </Anchor>
                ) : (
                  title
                )}
                {hasValue(description) && (
                  <p className="mt-1 line-clamp-2 whitespace-pre-line text-xs font-normal text-muted-foreground">
                    {description}
                  </p>
                )}
                {hasValue(date) && (
                  <p className="mt-1 text-xs font-normal text-muted-foreground sm:hidden">
                    {isPosted ? `${dateHeader} ${date}` : date}
                  </p>
                )}
              </TableCell>
              <TableCell className="hidden text-right align-top text-xs text-muted-foreground sm:table-cell">
                {hasValue(date) ? date : "-"}
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
