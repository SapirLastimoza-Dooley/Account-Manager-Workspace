import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { renderApp } from "../test/render";
import { App } from "./App";

describe("App", () => {
  it("renders the recruiter workspace", () => {
    renderApp(<App />);

    expect(screen.getByRole("heading", { name: /today's candidate desk/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /candidate board/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /quick prompts/i })).toBeInTheDocument();
  });

  it("lets a recruiter search visible candidates", async () => {
    const user = userEvent.setup();
    renderApp(<App />);

    await user.type(screen.getByRole("searchbox", { name: /search candidates/i }), "kubernetes");

    expect(screen.getByText("Andre Lewis")).toBeInTheDocument();
    expect(screen.queryByText("Maya Chen")).not.toBeInTheDocument();
  });
});
