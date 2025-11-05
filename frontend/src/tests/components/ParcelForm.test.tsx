import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import ParcelForm from "../../components/ParcelForm";

describe("ParcelForm", () => {
  it("submits tracking code and weight", () => {
    const onSubmit = vi.fn();
    render(<ParcelForm onSubmit={onSubmit} />);
    fireEvent.change(screen.getByPlaceholderText("Tracking code"), {
      target: { value: "ABC" },
    });
    fireEvent.click(screen.getByText("Create Parcel"));
    expect(onSubmit).toHaveBeenCalled();
  });
});
