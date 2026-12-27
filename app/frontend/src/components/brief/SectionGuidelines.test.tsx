import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import SectionGuidelines from "./SectionGuidelines";

describe("SectionGuidelines", () => {
  it("keeps hook order stable when the section changes", () => {
    const { rerender } = render(<SectionGuidelines sectionId="unknown" />);

    expect(screen.queryByText("Guidelines")).not.toBeInTheDocument();

    rerender(<SectionGuidelines sectionId="business-context" />);

    expect(screen.getByText("Guidelines")).toBeInTheDocument();
  });
});
