import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import ParamEditor, { Param, Model } from "./ParamEditor";
import React from "react";

const mockParams: Param[] = [
  { id: 1, name: "Назначение", type: "string" },
  { id: 2, name: "Длина", type: "string" },
];

const mockModel: Model = {
  paramValues: [
    { paramId: 1, value: "повседневное" },
    { paramId: 2, value: "макси" },
  ],
};

describe("ParamEditor", () => {
  it("displays fields by params list", () => {
    render(<ParamEditor params={mockParams} model={mockModel} />);
    expect(screen.getByText("Назначение")).toBeDefined();
    expect(screen.getByText("Длина")).toBeDefined();
  });

  it("correctly initializes from model.paramValues", () => {
    render(<ParamEditor params={mockParams} model={mockModel} />);
    const input = screen.getByLabelText("Назначение") as HTMLInputElement;
    expect(input.value).toBe("повседневное");
  });

  it("returns the correct result of getModel() after changes", () => {
    const ref = React.createRef<ParamEditor>();
    render(<ParamEditor ref={ref} params={mockParams} model={mockModel} />);

    const input = screen.getByLabelText("Длина") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "миди" } });

    const updatedModel = ref.current?.getModel();

    const lengthValue = updatedModel?.paramValues.find((v) => v.paramId === 2);
    expect(lengthValue?.value).toBe("миди");
  });
});
