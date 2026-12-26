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

const title = "Trip.com Travel Deals";
const description =
  "Subscribe to PH Alerts to get an email when there are new flight, hotel and travel deals from Trip.com Philippines.";
const url = Routes.TripComTravelDeals;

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

export default function TripComTravelDeals() {
  return (
    <Container>
      <div className="space-y-2">
        <Heading>{title}</Heading>
        <Subheading>{description}</Subheading>
      </div>
      <TravelDealsTable service={TravelDealsService.TRIP_COM_PH} />
      <Paragraph>
        <span className="font-medium">Trip.com</span> is an international online
        travel agency where you can book flights, hotels, trains and
        attractions. Its Philippine site runs seasonal campaigns, airline and
        hotel sales, and promos with local bank partners such as BPI.
      </Paragraph>
      <Paragraph>
        The table above may include deals that have already ended. Check the
        validity dates, then see the{" "}
        <Anchor href="https://ph.trip.com/sale/deals" isExternal>
          deals on Trip.com Philippines
        </Anchor>{" "}
        before you book. Some deals also have a limited number of vouchers.
      </Paragraph>
      <Paragraph>
        <span className="font-medium">PH Alerts</span> is a free notification
        service that monitors the Trip.com deals page. We will send you an email
        when we find a new deal.
      </Paragraph>
      <Paragraph>
        To get started, click the button below to go to the subscription form.
        Once there, switch on{" "}
        <span className="font-medium">Travel Deals (Trip.com)</span> and enter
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
