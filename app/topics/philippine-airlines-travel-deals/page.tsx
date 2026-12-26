import { Metadata } from "next";
import React from "react";
import { Anchor } from "@/components/ui/anchor";
import { Container } from "@/components/ui/container";
import Heading from "@/components/ui/heading";
import Subheading from "@/components/ui/subheading";
import Paragraph from "@/components/ui/paragraph";
import SubscribeLinkButton from "@/components/subscribe-link-button";
import { TravelDealsTable } from "@/components/travel-deals-table";
import { Routes, TravelDealsService } from "@/lib/enums";
import { META_OPEN_GRAPH, META_TWITTER } from "@/app/shared-metadata";

const title = "Philippine Airlines Travel Deals";
const description =
  "Subscribe to PH Alerts to get an email when there are new seat sales and promotions from Philippine Airlines.";
const url = Routes.PhilippineAirlinesTravelDeals;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: url,
  },
  openGraph: {
    ...META_OPEN_GRAPH,
    title,
    description,
    url,
  },
  twitter: {
    ...META_TWITTER,
    title,
    description,
  },
};

export default function PhilippineAirlinesTravelDeals() {
  return (
    <Container>
      <div className="space-y-2">
        <Heading>{title}</Heading>
        <Subheading>{description}</Subheading>
      </div>
      <TravelDealsTable
        service={TravelDealsService.PHILIPPINE_AIRLINES}
        dateColumn="posted"
      />
      <Paragraph>
        <span className="font-medium">Philippine Airlines (PR)</span> is the
        flag carrier of the Philippines, with domestic and international flights
        from hubs such as Manila and Cebu.
      </Paragraph>
      <Paragraph>
        The table above is based on the airline&apos;s press releases, so it
        includes sales that have already ended. Check the sale and travel dates
        in the article, then see the{" "}
        <Anchor
          href="https://www.philippineairlines.com/promo-offers"
          isExternal
        >
          Philippine Airlines promo page
        </Anchor>{" "}
        before you book.
      </Paragraph>
      <Paragraph>
        <span className="font-medium">PH Alerts</span> is a free notification
        service that monitors the Philippine Airlines press releases. We will
        send you an email when we find a new deal.
      </Paragraph>
      <Paragraph>
        To get started, click the button below to go to the subscription form.
        Once there, switch on{" "}
        <span className="font-medium">Travel Deals (Philippine Airlines)</span>{" "}
        and enter your email address.
      </Paragraph>
      <div className="sticky bottom-6 z-50 mt-8 text-center">
        <SubscribeLinkButton
          route={Routes.TravelCategory}
          linkText="Subscribe Now"
        />
      </div>
    </Container>
  );
}
