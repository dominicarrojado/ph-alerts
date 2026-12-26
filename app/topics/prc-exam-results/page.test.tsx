import { render, screen } from "@testing-library/react";
import { FetchStatus } from "@/lib/enums";
import Page from "./page";

jest.mock("../../../lib/api-hooks", () => ({
  useGetPrcResultsInfo: () => [
    FetchStatus.Loading,
    { items: [], updatedAt: "" },
    jest.fn(),
  ],
}));

describe("PrcExamResults", () => {
  it("renders the heading and links to the subscribe form", () => {
    render(<Page />);

    expect(
      screen.getByRole("heading", { level: 1, name: "PRC Exam Results" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Subscribe Now" })).toHaveAttribute(
      "href",
      expect.stringMatching(/^\/categories\/exam-results\/?#subscribe-form$/),
    );
  });
});
