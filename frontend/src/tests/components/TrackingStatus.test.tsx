import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import TrackingStatus from "../../components/TrackingStatus";

describe("TrackingStatus", () => {
  it("renders items", () => {
    render(
      <TrackingStatus
        items={[
          {
            location: "Hub",
            status: "in_transit",
            timestamp: new Date().toISOString(),
          },
        ]}
      />
    );
    expect(screen.getByText("in_transit")).toBeInTheDocument();
  });
});
