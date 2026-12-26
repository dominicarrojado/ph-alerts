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

const title = "Traveloka Travel Deals";
const description =
  "Subscribe to PH Alerts to get an email when there are new travel promotions from Traveloka Philippines.";
const url = Routes.TravelokaTravelDeals;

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

export default function TravelokaTravelDeals() {
  return (
    <Container>
      <div className="space-y-2">
        <Heading>{title}</Heading>
        <Subheading>{description}</Subheading>
      </div>
      <TravelDealsTable service={TravelDealsService.TRAVELOKA_PH} />
      <Paragraph>
        <span className="font-medium">Traveloka</span> is a Southeast Asian
        travel platform where you can book flights, hotels, cruises and
        attractions.
      </Paragraph>
      <Paragraph>
        The table above lists the{" "}
        <Anchor href="https://www.traveloka.com/en-ph/promotion" isExternal>
          promotions on Traveloka Philippines
        </Anchor>
        . Some of them are long-running pages about its services rather than
        limited-time sales, so check the terms on Traveloka before you book.
      </Paragraph>
      <Paragraph>
        <span className="font-medium">PH Alerts</span> is a free notification
        service that monitors the Traveloka promotions page. We will send you an
        email when we find a new promotion.
      </Paragraph>
      <Paragraph>
        To get started, click the button below to go to the subscription form.
        Once there, switch on{" "}
        <span className="font-medium">Travel Deals (Traveloka)</span> and enter
        your email address.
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
