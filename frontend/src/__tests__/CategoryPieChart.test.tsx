import { render, screen } from "@testing-library/react";
import CategoryPieChart from "@/components/CategoryPieChart";
import type { CategorySummary } from "@/types";

const mockData: CategorySummary[] = [
  { category_id: 1, category_name: "食費", total: 50000 },
  { category_id: 2, category_name: "家賃", total: 80000 },
  { category_id: null, category_name: "未分類", total: 5000 },
];

describe("CategoryPieChart", () => {
  it("lists categories from largest to smallest with amount and share", () => {
    render(<CategoryPieChart data={mockData} />);
    const rows = screen.getAllByRole("listitem");
    expect(rows.map((r) => r.textContent)).toEqual([
      expect.stringContaining("家賃"),
      expect.stringContaining("食費"),
      expect.stringContaining("未分類"),
    ]);
    expect(rows[0]).toHaveTextContent("80,000円");
    expect(rows[0]).toHaveTextContent("59%");
  });

  it("renders title", () => {
    render(<CategoryPieChart data={mockData} title="支出カテゴリー" />);
    expect(screen.getByText("支出カテゴリー")).toBeInTheDocument();
  });

  it("shows message when no data", () => {
    render(<CategoryPieChart data={[]} />);
    expect(screen.getByText("データがありません")).toBeInTheDocument();
  });
});
