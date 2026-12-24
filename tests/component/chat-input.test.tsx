import { describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { renderToString } from "react-dom/server";
import { ChatInput } from "@/components/chat/chat-input";

function setup(overrides: { value?: string; isStreaming?: boolean } = {}) {
  const onSubmit = vi.fn();
  const onChange = vi.fn();
  const onStop = vi.fn();
  render(
    <ChatInput
      value={overrides.value ?? ""}
      onChange={onChange}
      onSubmit={onSubmit}
      onStop={onStop}
      isStreaming={overrides.isStreaming ?? false}
      placeholder="Ask…"
      dir="ltr"
      sendLabel="Send"
      stopLabel="Stop"
    />,
  );
  return { onSubmit, onChange, onStop };
}

describe("ChatInput", () => {
  it("submits on Enter", async () => {
    const user = userEvent.setup();
    const { onSubmit } = setup({ value: "hi" });
    await user.type(screen.getByLabelText("Ask…"), "{Enter}");
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it("does not submit on Shift+Enter", async () => {
    const user = userEvent.setup();
    const { onSubmit } = setup({ value: "hi" });
    await user.type(screen.getByLabelText("Ask…"), "{Shift>}{Enter}{/Shift}");
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("does not submit the Enter that confirms an IME composition", () => {
    const { onSubmit } = setup({ value: "日本" });
    const box = screen.getByLabelText("Ask…");
    fireEvent.keyDown(box, { key: "Enter", isComposing: true });
    fireEvent.keyDown(box, { key: "Enter", keyCode: 229 });
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("disables the send button when empty", () => {
    setup({ value: "" });
    expect(screen.getByLabelText("Send")).toBeDisabled();
  });

  it("shows the Stop button (not Send) while streaming", () => {
    const { onStop } = setup({ value: "hi", isStreaming: true });
    expect(screen.getByLabelText("Stop")).toBeInTheDocument();
    expect(screen.queryByLabelText("Send")).not.toBeInTheDocument();
    expect(onStop).not.toHaveBeenCalled();
  });

  it("keeps what was typed before the page's scripts loaded", () => {
    function Box() {
      const [value, setValue] = useState("");
      return (
        <ChatInput
          value={value}
          onChange={setValue}
          onSubmit={() => {}}
          onStop={() => {}}
          isStreaming={false}
          placeholder="Ask…"
          dir="ltr"
          sendLabel="Send"
          stopLabel="Stop"
        />
      );
    }
    const container = document.createElement("div");
    document.body.append(container);
    container.innerHTML = renderToString(<Box />);
    container.querySelector("textarea")!.value = "typed early";
    render(<Box />, { container, hydrate: true });
    expect(screen.getByLabelText("Ask…")).toHaveValue("typed early");
    expect(screen.getByLabelText("Send")).toBeEnabled();
  });
});
