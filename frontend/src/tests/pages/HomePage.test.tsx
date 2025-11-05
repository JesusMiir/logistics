import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import HomePage from "../../pages/HomePage";

describe("HomePage", () => {
  it("renders distributions", () => {
    render(<HomePage />);
    expect(screen.getByText("Distributions")).toBeInTheDocument();
  });
});
