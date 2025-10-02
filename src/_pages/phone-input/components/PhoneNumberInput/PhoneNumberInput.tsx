"use client";
import { useCallback, useRef } from "react";
import { Group, Stack, Text, TextInput } from "@mantine/core";
import { TextInputProps } from "@mantine/core";
import parsePhoneNumberFromString from "libphonenumber-js";

import { PhoneNumberCodeSelect } from "./child/PhoneNumberCodeSelect";

function PhoneNumberInput({
  value,
  setValue,
  inputProps,
}: {
  inputProps: Omit<TextInputProps, "value" | "onChange">;
  value: { countryCallingCode: string; nationalNumber: string };
  setValue: (value: {
    countryCallingCode: string;
    nationalNumber: string;
  }) => void;
}) {
  const phoneInputRef = useRef<HTMLInputElement>(null);

  const getCountryCodeByNumber = useCallback(() => {
    const number = `${value.countryCallingCode}${value.nationalNumber}`;
    const countryCode = parsePhoneNumberFromString(number)?.country;
    return countryCode;
  }, [value.countryCallingCode, value.nationalNumber]);

  console.log(`getCountryCodeByNumber`, getCountryCodeByNumber());
  return (
    <Stack gap={16}>
      <Text>{inputProps.label}</Text>
      <Stack gap={8}>
        <Group gap={16}>
          <PhoneNumberCodeSelect
            value={value.countryCallingCode}
            onChange={(code) =>
              setValue({ ...value, countryCallingCode: code })
            }
            inputProps={inputProps}
            onOptionSubmit={() => phoneInputRef.current?.focus()}
          />
          <TextInput
            {...inputProps}
            ref={phoneInputRef}
            value={value.nationalNumber}
            onChange={(e) =>
              setValue({ ...value, nationalNumber: e.target.value })
            }
          />
        </Group>
        {inputProps.error && (
          <Text c="var(--mantine-color-red-5)">{inputProps.error}</Text>
        )}
      </Stack>
    </Stack>
  );
}

export default PhoneNumberInput;
