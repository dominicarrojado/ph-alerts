import { render, screen } from "@testing-library/react";
import { FetchStatus } from "@/lib/enums";
import Page from "./page";

jest.mock("../../../lib/api-hooks", () => ({
  useGetTravelDealsInfo: () => [
    FetchStatus.Loading,
    { items: [], updatedAt: "", lastAvailableAt: "" },
    jest.fn(),
  ],
}));

describe("PhilippineAirlinesTravelDeals", () => {
  it("renders the heading and links to the subscribe form", () => {
    render(<Page />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Philippine Airlines Travel Deals",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("columnheader", { name: "Posted" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Subscribe Now" })).toHaveAttribute(
      "href",
      expect.stringMatching(/^\/categories\/travel\/?#subscribe-form$/),
    );
  });
});
