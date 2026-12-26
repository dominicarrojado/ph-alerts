import { render, screen, within } from "@testing-library/react";
import { useGetTravelDealsInfo } from "@/lib/api-hooks";
import { FetchStatus, TravelDealsService } from "@/lib/enums";
import { TravelDeal } from "@/lib/types";
import { TravelDealsTable } from "./travel-deals-table";

jest.mock("../lib/api-hooks", () => ({
  useGetTravelDealsInfo: jest.fn(),
}));

const createDeal = (deal: Partial<TravelDeal> = {}): TravelDeal => ({
  title: "Seat sale",
  description: "Up to 50% off",
  imageUrl: "",
  imageWidth: 0,
  imageHeight: 0,
  link: "https://example.com/seat-sale",
  duration: "1 - 7 December 2026",
  ...deal,
});

const renderTable = (
  items: Array<TravelDeal>,
  fetchStatus = FetchStatus.Success,
  lastAvailableAt = "",
) => {
  const getTravelDealsInfo = jest.fn();

  jest
    .mocked(useGetTravelDealsInfo)
    .mockReturnValue([
      fetchStatus,
      { items, updatedAt: "26 December 2026 at 8:24 am", lastAvailableAt },
      getTravelDealsInfo,
    ]);

  const view = render(
    <TravelDealsTable service={TravelDealsService.TRAVELOKA_PH} />,
  );

  return { ...view, getTravelDealsInfo };
};

// The duration is in the promotion cell on mobile and in its own cell on desktop
const getCells = () =>
  within(screen.getAllByRole("row")[1]).getAllByRole("cell");

describe("TravelDealsTable", () => {
  it("requests the deals and shows a skeleton while loading", () => {
    const { getTravelDealsInfo } = renderTable([], FetchStatus.Loading);

    expect(useGetTravelDealsInfo).toHaveBeenCalledWith(
      TravelDealsService.TRAVELOKA_PH,
    );
    expect(getTravelDealsInfo).toHaveBeenCalledTimes(1);
    expect(
      screen.getByRole("table", { name: "Loading travel deals" }),
    ).toHaveAttribute("aria-busy", "true");
  });

  it("shows the deals", () => {
    renderTable([createDeal()]);

    const [promotion, validity] = getCells();
    expect(promotion).toHaveTextContent(
      /^Seat saleUp to 50% off1 - 7 December 2026$/,
    );
    expect(validity).toHaveTextContent(/^1 - 7 December 2026$/);
    expect(screen.getByRole("link", { name: "Seat sale" })).toHaveAttribute(
      "href",
      "https://example.com/seat-sale",
    );
    expect(
      screen.getByText("Last updated on 26 December 2026 at 8:24 am."),
    ).toBeInTheDocument();
  });

  it.each(["-", "x"])("treats the duration %s as empty", (duration) => {
    renderTable([createDeal({ duration })]);

    const [promotion, validity] = getCells();
    expect(promotion).toHaveTextContent(/^Seat saleUp to 50% off$/);
    expect(validity).toHaveTextContent(/^-$/);
  });

  it("hides a placeholder description", () => {
    renderTable([createDeal({ description: "-", duration: "-" })]);

    expect(getCells()[0]).toHaveTextContent(/^Seat sale$/);
  });

  it("shows the title as plain text when the link is broken", () => {
    renderTable([
      createDeal({ link: "https://www.philippineairlines.comundefined" }),
    ]);

    expect(screen.getByText("Seat sale")).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("shows a message when there are no deals", () => {
    renderTable([]);

    expect(
      screen.getByText("No travel deals currently available."),
    ).toBeInTheDocument();
  });

  it("shows when the last deal was spotted when there are no deals", () => {
    renderTable([], FetchStatus.Success, "1 December 2026 at 8:00 am");

    expect(
      screen.getByText(
        "Last travel deal was spotted on 1 December 2026 at 8:00 am.",
      ),
    ).toBeInTheDocument();
  });

  it("shows nothing when the request fails", () => {
    const { container } = renderTable([], FetchStatus.Failure);

    expect(container).toBeEmptyDOMElement();
  });
});
