import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import Chat from "./Chat";

afterEach(() => {
  vi.useRealTimers();
});

it("opens the log on Enter and preserves a new draft while waiting", () => {
  vi.useFakeTimers();
  render(<Chat />);
  const input = screen.getByRole("textbox");
  expect(screen.queryByRole("log")).not.toBeInTheDocument();

  fireEvent.change(input, { target: { value: "  Marte en Libra  " } });
  fireEvent.keyDown(input, { key: "Enter" });
  expect(screen.getByRole("log")).toHaveTextContent("Marte en Libra");
  expect(input).toHaveValue("");
  expect(screen.getByRole("img")).toHaveClass("angel--thinking");

  fireEvent.change(input, { target: { value: "Segunda pregunta" } });
  fireEvent.keyDown(input, { key: "Enter" });
  expect(screen.getByRole("button")).toBeDisabled();
  act(() => vi.advanceTimersByTime(1500));
  expect(screen.getByRole("log")).toHaveTextContent("¿Querés contarme un poco más sobre eso?");
  expect(screen.getByRole("log")).not.toHaveTextContent(/Vos|Black Angel/);
  expect(screen.getByRole("log")).not.toHaveTextContent("Segunda pregunta");
  expect(screen.getByRole("img")).toHaveClass("angel--idle");
  expect(input).toHaveValue("Segunda pregunta");
  expect(screen.getByRole("button")).toBeEnabled();
});

it("ignores blank messages, supports Shift+Enter and sends by click", async () => {
  const user = userEvent.setup();
  render(<Chat />);
  const input = screen.getByRole("textbox");
  await user.type(input, "  {Enter}");
  expect(screen.queryByRole("log")).not.toBeInTheDocument();
  await user.type(input, "Sol{Shift>}{Enter}{/Shift}en Cáncer");
  expect(input).toHaveValue("  Sol\nen Cáncer");
  await user.click(screen.getByRole("button"));
  expect(screen.getByRole("log")).toHaveTextContent("Sol en Cáncer");
  expect(input).toHaveFocus();
});
