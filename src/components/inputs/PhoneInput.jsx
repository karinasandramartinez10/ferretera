import React, { useRef } from "react";
import { InputAdornment, TextField } from "@mui/material";

const COUNTRY_CODE = "52";
const CALLING_CODE = `+${COUNTRY_CODE}`;
const NATIONAL_LENGTH = 10;
const MAX_DIGITS = 15;
const LEGACY_MOBILE_PREFIX = "1";

const splitNational = (raw) => {
  const digits = raw.replace(/\D/g, "");
  const hasCountryCode = raw.trim().startsWith("+") || digits.length > NATIONAL_LENGTH;
  let prefix = hasCountryCode && digits.startsWith(COUNTRY_CODE) ? COUNTRY_CODE.length : 0;
  if (
    digits.length - prefix === NATIONAL_LENGTH + 1 &&
    digits.startsWith(LEGACY_MOBILE_PREFIX, prefix)
  ) {
    prefix += LEGACY_MOBILE_PREFIX.length;
  }
  return { national: digits.slice(prefix, prefix + MAX_DIGITS), prefix };
};

const toNationalDigits = (raw) => (raw ? splitNational(raw).national : "");

const PhoneInput = ({ value, onChange, InputProps, inputProps, inputRef, ...props }) => {
  const fieldRef = useRef(null);

  const setRefs = (node) => {
    fieldRef.current = node;
    if (typeof inputRef === "function") inputRef(node);
    else if (inputRef) inputRef.current = node;
  };

  const handleChange = (event) => {
    const { value: raw, selectionStart } = event.target;
    const { national, prefix } = splitNational(raw);
    const digitsBeforeCaret = raw.slice(0, selectionStart ?? raw.length).replace(/\D/g, "").length;
    const caret = Math.min(Math.max(digitsBeforeCaret - prefix, 0), national.length);

    onChange(national ? `${CALLING_CODE}${national}` : "");

    queueMicrotask(() => {
      const input = fieldRef.current;
      if (input && document.activeElement === input) input.setSelectionRange(caret, caret);
    });
  };

  return (
    <TextField
      {...props}
      type="tel"
      value={toNationalDigits(value)}
      onChange={handleChange}
      inputRef={setRefs}
      InputProps={{
        ...InputProps,
        startAdornment: <InputAdornment position="start">{CALLING_CODE}</InputAdornment>,
      }}
      inputProps={{ ...inputProps, inputMode: "numeric", autoComplete: "tel-national" }}
    />
  );
};

export default PhoneInput;
