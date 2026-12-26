import { Metadata } from "next";
import React from "react";
import { Anchor } from "@/components/ui/anchor";
import { Container } from "@/components/ui/container";
import Heading from "@/components/ui/heading";
import Subheading from "@/components/ui/subheading";
import Paragraph from "@/components/ui/paragraph";
import SubscribeLinkButton from "@/components/subscribe-link-button";
import { Routes } from "@/lib/enums";
import { META_OPEN_GRAPH, META_TWITTER } from "@/app/shared-metadata";
import { PrcResultsTable } from "./prc-results-table";

const title = "PRC Exam Results";
const description =
  "Subscribe to PH Alerts to get an email when there are new PRC licensure examination results.";
const url = Routes.PrcExamResults;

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

export default function PrcExamResults() {
  return (
    <Container>
      <div className="space-y-2">
        <Heading>{title}</Heading>
        <Subheading>{description}</Subheading>
      </div>
      <PrcResultsTable />
      <Paragraph>
        The{" "}
        <span className="font-medium">
          Professional Regulation Commission (PRC)
        </span>{" "}
        is the government agency that regulates professions in the Philippines
        and holds their licensure examinations.
      </Paragraph>
      <Paragraph>
        The table above links to official announcements on the{" "}
        <Anchor href="https://www.prc.gov.ph/" isExternal>
          PRC website
        </Anchor>
        . This page does not look up individual results. To check if you passed,
        open the announcement for your examination.
      </Paragraph>
      <Paragraph>
        <span className="font-medium">PH Alerts</span> is a free notification
        service that monitors these announcements. We will send you an email
        when we find new results. PH Alerts is not affiliated with the PRC.
      </Paragraph>
      <Paragraph>
        To get started, click the button below to go to the subscription form.
        Once there, switch on{" "}
        <span className="font-medium">Licensure Examination Results (PRC)</span>{" "}
        and enter your email address.
      </Paragraph>
      <div className="sticky bottom-6 z-50 mt-8 text-center">
        <SubscribeLinkButton
          route={Routes.ExamResultsCategory}
          linkText="Subscribe Now"
        />
      </div>
    </Container>
  );
}
