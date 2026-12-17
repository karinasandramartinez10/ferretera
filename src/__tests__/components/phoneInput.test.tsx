import { describe, it, expect, vi } from "vitest";
import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PhoneInput from "../../components/inputs/PhoneInput";

const Harness = ({ initial = "", onValue }: { initial?: string; onValue: (v: string) => void }) => {
  const [value, setValue] = useState(initial);
  return (
    <PhoneInput
      label="Teléfono"
      value={value}
      onChange={(next: string) => {
        setValue(next);
        onValue(next);
      }}
    />
  );
};

describe("PhoneInput", () => {
  it("entrega el número en E.164 con +52 y muestra solo los 10 dígitos", async () => {
    const onValue = vi.fn();
    render(<Harness onValue={onValue} />);
    const input = screen.getByLabelText("Teléfono");
    await userEvent.type(input, "55 1234-5678");
    expect(onValue).toHaveBeenLastCalledWith("+525512345678");
    expect(input).toHaveValue("5512345678");
  });

  it("entiende la lada escrita tecla por tecla", async () => {
    const onValue = vi.fn();
    render(<Harness onValue={onValue} />);
    const input = screen.getByLabelText("Teléfono");
    await userEvent.type(input, "+52 55 1234 5678");
    expect(onValue).toHaveBeenLastCalledWith("+525512345678");
    expect(input).toHaveValue("5512345678");
  });

  it("entiende la lada con el 1 de celular escrita tecla por tecla", async () => {
    const onValue = vi.fn();
    render(<Harness onValue={onValue} />);
    await userEvent.type(screen.getByLabelText("Teléfono"), "52 1 55 1234 5678");
    expect(onValue).toHaveBeenLastCalledWith("+525512345678");
  });

  it("no recorta un número con dígitos de más: lo deja para que la validación lo marque", async () => {
    const onValue = vi.fn();
    render(<Harness onValue={onValue} />);
    await userEvent.type(screen.getByLabelText("Teléfono"), "55123456789");
    expect(onValue).toHaveBeenLastCalledWith("+5255123456789");
  });

  it("acepta un número pegado con lada internacional", async () => {
    const onValue = vi.fn();
    render(<Harness onValue={onValue} />);
    const input = screen.getByLabelText("Teléfono");
    await userEvent.click(input);
    await userEvent.paste("+52 1 55 1234 5678");
    expect(onValue).toHaveBeenLastCalledWith("+525512345678");
  });

  it("al borrar todo entrega vacío, no el +52 suelto", async () => {
    const onValue = vi.fn();
    render(<Harness initial="+525512345678" onValue={onValue} />);
    const input = screen.getByLabelText("Teléfono");
    expect(input).toHaveValue("5512345678");
    await userEvent.clear(input);
    expect(onValue).toHaveBeenLastCalledWith("");
  });

  it("deja el cursor donde estaba al corregir un dígito en medio", async () => {
    const onValue = vi.fn();
    render(<Harness initial="+525512345678" onValue={onValue} />);
    const input = screen.getByLabelText("Teléfono") as HTMLInputElement;
    await userEvent.click(input);
    input.setSelectionRange(4, 4);
    await userEvent.keyboard("{Backspace}");
    expect(onValue).toHaveBeenLastCalledWith("+52551345678");
    expect(input.selectionStart).toBe(3);
    await userEvent.keyboard("9");
    expect(onValue).toHaveBeenLastCalledWith("+525519345678");
    expect(input.selectionStart).toBe(4);
  });

  it("no mueve el cursor al final cuando la tecla no es un dígito", async () => {
    const onValue = vi.fn();
    render(<Harness initial="+525512345678" onValue={onValue} />);
    const input = screen.getByLabelText("Teléfono") as HTMLInputElement;
    await userEvent.click(input);
    input.setSelectionRange(4, 4);
    await userEvent.keyboard("a");
    expect(input).toHaveValue("5512345678");
    expect(input.selectionStart).toBe(4);
  });
});
