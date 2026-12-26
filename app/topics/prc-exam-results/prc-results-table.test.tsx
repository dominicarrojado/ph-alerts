import { render, screen, within } from "@testing-library/react";
import { useGetPrcResultsInfo } from "@/lib/api-hooks";
import { FetchStatus } from "@/lib/enums";
import { PrcResult } from "@/lib/types";
import { PrcResultsTable } from "./prc-results-table";

jest.mock("../../../lib/api-hooks", () => ({
  useGetPrcResultsInfo: jest.fn(),
}));

const result: PrcResult = {
  title: "Civil Engineers Licensure Examination Results",
  date: "02 October 2026",
  body: "The PRC announces that 6,337 out of 17,062 passed.",
  link: "https://www.prc.gov.ph/article/civil-engineers",
};

const renderTable = (
  items: Array<PrcResult>,
  fetchStatus = FetchStatus.Success,
) => {
  const getPrcResultsInfo = jest.fn();

  jest
    .mocked(useGetPrcResultsInfo)
    .mockReturnValue([
      fetchStatus,
      { items, updatedAt: "11 October 2026 at 5:21 pm" },
      getPrcResultsInfo,
    ]);

  return { ...render(<PrcResultsTable />), getPrcResultsInfo };
};

describe("PrcResultsTable", () => {
  it("requests the results and shows a skeleton while loading", () => {
    const { getPrcResultsInfo } = renderTable([], FetchStatus.Loading);

    expect(getPrcResultsInfo).toHaveBeenCalledTimes(1);
    expect(
      screen.getByRole("table", { name: "Loading PRC results" }),
    ).toHaveAttribute("aria-busy", "true");
  });

  it("shows the announcements", () => {
    renderTable([result]);

    const [announcement, date] = within(
      screen.getAllByRole("row")[1],
    ).getAllByRole("cell");
    expect(announcement).toHaveTextContent(`${result.title}${result.body}`);
    expect(date).toHaveTextContent(/^02 October 2026$/);
    expect(screen.getByRole("link", { name: result.title })).toHaveAttribute(
      "href",
      result.link,
    );
    expect(
      screen.getByText("Last updated on 11 October 2026 at 5:21 pm."),
    ).toBeInTheDocument();
  });

  it("shows a message when there are no announcements", () => {
    renderTable([]);

    expect(
      screen.getByText(/^No announcements currently available\./),
    ).toBeInTheDocument();
  });

  it("shows nothing when the request fails", () => {
    const { container } = renderTable([], FetchStatus.Failure);

    expect(container).toBeEmptyDOMElement();
  });
});
