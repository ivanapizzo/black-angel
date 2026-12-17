import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import App from "../App";
import Angel from "./Angel";

// React listens for the prefixed event in jsdom without AnimationEvent.
function finishAnimation(element: Element) {
  const name = "AnimationEvent" in window ? "animationend" : "webkitAnimationEnd";
  fireEvent(element, new Event(name, { bubbles: true }));
}

it("lands only when the entrance ends, even if a wing finishes first", () => {
  render(<App />);
  const angel = screen.getByRole("img", { name: "Ángel de Black Angel" });
  expect(angel).toHaveClass("angel--entering");
  finishAnimation(angel.querySelector(".angel__wing")!);
  expect(angel).toHaveClass("angel--entering");
  finishAnimation(angel);
  expect(angel).toHaveClass("angel--idle");
});

it("returns to rest after thinking without replaying the entrance", () => {
  const { rerender } = render(<Angel status="thinking" />);
  const angel = screen.getByRole("img", { name: "Ángel pensando" });
  expect(angel).toHaveClass("angel--thinking");
  rerender(<Angel status="idle" />);
  expect(angel).toHaveClass("angel--idle");
  expect(angel).toHaveAccessibleName("Ángel de Black Angel");
});
