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
import { useGetPrcResultsInfo } from "@/lib/api-hooks";
import { FetchStatus } from "@/lib/enums";

export function PrcResultsTable() {
  const [fetchState, prcResultsInfo, getPrcResultsInfo] =
    useGetPrcResultsInfo();
  const { items: prcResults, updatedAt } = prcResultsInfo;

  useEffect(() => {
    getPrcResultsInfo();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (fetchState === FetchStatus.Failure) {
    return null;
  }

  if (fetchState !== FetchStatus.Success) {
    return (
      <Table className="my-6" aria-busy="true" aria-label="Loading PRC results">
        <TableCaption>
          <Skeleton className="mx-auto h-5 w-1/2" />
        </TableCaption>
        <TableHeader>
          <TableRow className="h-[48px]">
            <TableHead>Announcement</TableHead>
            <TableHead className="w-1/3 text-right sm:w-[160px]">
              Date
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: 8 }).map((_, index) => (
            <TableRow key={index}>
              <TableCell>
                <Skeleton className="h-10 w-3/4" />
                <Skeleton className="mt-1 h-8 w-5/6" />
              </TableCell>
              <TableCell className="text-right align-top">
                <Skeleton className="ml-auto h-5 w-20" />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  }

  if (prcResults.length === 0) {
    return (
      <Alert className="my-6">
        <CheckCircle className="mt-1 h-4 w-4" />
        <AlertTitle className="leading-normal">
          No announcements currently available. Last updated on {updatedAt}.
        </AlertTitle>
      </Alert>
    );
  }

  return (
    <Table className="my-6">
      <TableCaption>Last updated on {updatedAt}.</TableCaption>
      <TableHeader>
        <TableRow className="h-[48px]">
          <TableHead>Announcement</TableHead>
          <TableHead className="w-1/3 text-right sm:w-[160px]">Date</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {prcResults.map(({ title, date, body, link }, index) => (
          <TableRow key={`${title}-${index}`}>
            <TableCell className="font-medium">
              <Anchor href={link} isExternal>
                {title}
              </Anchor>
              {body && (
                <p className="mt-1 line-clamp-2 text-xs font-normal text-muted-foreground">
                  {body}
                </p>
              )}
            </TableCell>
            <TableCell className="text-right align-top text-muted-foreground sm:whitespace-nowrap">
              {date}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
