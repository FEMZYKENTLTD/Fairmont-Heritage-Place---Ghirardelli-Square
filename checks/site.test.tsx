// @vitest-environment jsdom
import { test, expect, vi } from "vitest";
import { screen, waitFor, fireEvent } from "@testing-library/react";
import { residences, business, photos } from "../src/data";
test("verified local content and real destinations", () => {
  expect(residences).toHaveLength(4);
  expect(photos).toHaveLength(6);
  expect(business.phone).toBe("+1 415 268 9900");
  expect(business.maps).toBe("https://maps.app.goo.gl/kvX6trLSkeNs6i2t7");
  for (const r of residences) {
    expect(r.code).toMatch(/^[a-z0-9]+$/);
  }
});
test("navigation, filters, menus, contact links, gallery and legal pages work", async () => {
  document.body.innerHTML = '<div id="root"></div>';
  window.scrollTo = vi.fn();
  await import("../src/main");
  await waitFor(() =>
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain(
      "San Francisco",
    ),
  );
  fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
  expect(
    screen
      .getByRole("button", { name: "Close menu" })
      .getAttribute("aria-expanded"),
  ).toBe("true");
  fireEvent.click(screen.getAllByRole("link", { name: "The residences" })[0]);
  await waitFor(() =>
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain(
      "Room for",
    ),
  );
  fireEvent.click(
    screen.getByRole("button", { name: "Two bedrooms", exact: true }),
  );
  expect(document.querySelectorAll(".residence-grid article")).toHaveLength(1);
  fireEvent.click(screen.getByRole("button", { name: "All residences" }));
  expect(document.querySelectorAll(".residence-grid article")).toHaveLength(4);
  for (const [name, title] of [
    ["Plan your stay", "See you"],
    ["Gallery", "The art"],
    ["Sources & credits", "Grounded"],
    ["Privacy", "Simple"],
  ]) {
    fireEvent.click(screen.getAllByRole("link", { name, exact: true })[0]);
    await waitFor(() =>
      expect(screen.getByRole("heading", { level: 1 }).textContent).toContain(
        title,
      ),
    );
  }
  expect(document.querySelector('a[href="tel:+14152689900"]')).not.toBeNull();
  for (const a of document.querySelectorAll("a"))
    expect(a.getAttribute("href")).not.toBe("");
});
