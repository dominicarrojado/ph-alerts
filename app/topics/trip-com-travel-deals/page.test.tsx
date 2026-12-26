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

describe("TripComTravelDeals", () => {
  it("renders the heading and links to the subscribe form", () => {
    render(<Page />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Trip.com Travel Deals" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Subscribe Now" })).toHaveAttribute(
      "href",
      expect.stringMatching(/^\/categories\/travel\/?#subscribe-form$/),
    );
  });
});
