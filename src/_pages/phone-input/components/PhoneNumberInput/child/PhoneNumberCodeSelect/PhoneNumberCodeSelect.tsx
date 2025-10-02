"use client";
import { useMemo, useState } from "react";
import { Group, Text } from "@mantine/core";
import {
  Combobox,
  Divider,
  rem,
  ScrollArea,
  TextInput,
  TextInputProps,
  useCombobox,
} from "@mantine/core";
import { useDebouncedValue } from "@mantine/hooks";

import { CountryRoundIcon } from "../../child/CountryRoundIcon";
import { IconSearch } from "@_shared/assets";
import { PhoneNumberUtil } from "google-libphonenumber";
import countries from "world-countries";

function PhoneNumberCodeSelect({
  value,
  onChange,
  inputProps,
  onOptionSubmit,
}: {
  value: string;
  onChange: (value: string) => void;
  inputProps?: TextInputProps;
  onOptionSubmit?: () => void;
}) {
  const phoneUtil = PhoneNumberUtil.getInstance();

  const [searchByCountryName, setSearchByCountryName] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("");

  const [debouncedSearchByCountryName] = useDebouncedValue(
    searchByCountryName,
    300
  );
  const [debouncedSearchByCountryCode] = useDebouncedValue(value, 300);

  const [lastChanged, setLastChanged] = useState<"value" | "search">("value");

  const combobox = useCombobox({
    onDropdownClose: () => {
      combobox.resetSelectedOption();
      setSearchByCountryName("");
      setLastChanged("value");
    },
  });

  interface INumbersMetadata {
    code: string;
    prefix: string;
    name?: string;
  }

  const numbersMetadata: INumbersMetadata[] = useMemo(() => {
    /*
     * OR using `libphonenumber-js`
     *
     * import { getCountries } from "libphonenumber-js";
     * const countryCodes: string[] = getCountries();
     */
    const countryCodes: string[] = phoneUtil.getSupportedRegions();
    const regionNamesInEnglish = new Intl.DisplayNames(["en"], {
      type: "region",
    });

    return countryCodes
      .map((code) => ({
        code,

        /*
         * OR using `libphonenumber-js`
         *
         * import { getCountries } from "libphonenumber-js";
         * prefix: `+${getCountryCallingCode(code)}`,
         */
        prefix: `+${phoneUtil.getCountryCodeForRegion(code)}`,
        name: regionNamesInEnglish.of(code),
      }))
      .sort((a, b) => a.prefix.localeCompare(b.prefix));
  }, [phoneUtil]);

  const filteredOptions = useMemo(() => {
    if (debouncedSearchByCountryCode && lastChanged === "value") {
      return numbersMetadata.filter(({ prefix }) =>
        prefix
          .replace("+", "")
          .startsWith(debouncedSearchByCountryCode.replace("+", "").trim())
      );
    }

    if (debouncedSearchByCountryName && lastChanged === "search") {
      return numbersMetadata.filter(({ name }) =>
        name
          ?.toLowerCase()
          .startsWith(debouncedSearchByCountryName.toLowerCase().trim())
      );
    }

    return numbersMetadata;
  }, [
    numbersMetadata,
    debouncedSearchByCountryCode,
    debouncedSearchByCountryName,
    lastChanged,
  ]);

  const options = useMemo(() => {
    return filteredOptions.map((item) => (
      <Combobox.Option
        value={item.prefix}
        key={`${item.code}-${item.prefix}`}
        onClick={() => setSelectedCountry(item.code)}
      >
        <Group flex="1" gap={16}>
          <CountryRoundIcon countryCode={item.code} w={24} h={24} />
          <Text>{item.prefix}</Text>
          <Text>{item.name}</Text>
        </Group>
      </Combobox.Option>
    ));
  }, [filteredOptions]);

  return (
    <Combobox
      onOptionSubmit={(optionValue) => {
        onChange(optionValue);
        if (combobox.dropdownOpened) combobox.closeDropdown();
        onOptionSubmit?.();
      }}
      store={combobox}
      width={"max-content"}
    >
      <Combobox.Target>
        <TextInput
          value={value}
          leftSection={
            <CountryRoundIcon countryCode={selectedCountry} w={24} h={24} />
          }
          onChange={(event) => {
            if (!combobox.dropdownOpened) combobox.openDropdown();

            setLastChanged("value");
            onChange(event.currentTarget.value);

            if (!event.currentTarget.value.slice(1))
              return setSelectedCountry("");

            /*
             * OR using `libphonenumber-js`
             * But unlike `google-libphonenumber`, it can't return a country code if there are multiple matching options.
             * I guess you should implement some sort of ranking to the countries metadata entries.
             * 
             * import { AsYouType } from "libphonenumber-js";
             * const asYouType = new AsYouType();
             * asYouType.input(event.currentTarget.value);
             * asYouType.getCountry(); <-- will return `undefined` if there are multiple matching options
             */
            const regionCode = phoneUtil.getRegionCodeForCountryCode(
              Number(event.currentTarget.value)
            );

            const isCountryFlagAvailableForRegionCode = countries.find((c) => {
              const ucRegionCode = String(regionCode).toUpperCase();

              return (
                c.cca2 === ucRegionCode ||
                c.ccn3 === ucRegionCode ||
                c.cca3 == ucRegionCode
              );
            });

            if (isCountryFlagAvailableForRegionCode) {
              setSelectedCountry(regionCode);
              onOptionSubmit?.();
            }
          }}
          onClick={() => {
            if (!combobox.dropdownOpened) combobox.toggleDropdown();
          }}
          w={rem(120)}
          {...inputProps}
        />
      </Combobox.Target>
      <Combobox.Dropdown>
        <TextInput
          value={searchByCountryName}
          onChange={(event) => {
            setLastChanged("search");
            setSearchByCountryName(event.currentTarget.value);
          }}
          placeholder="Search country"
          rightSection={<IconSearch height={24} width={24} />}
        />
        <Divider my={16} />
        <Combobox.Options>
          <ScrollArea.Autosize type="scroll" mah={rem(200)}>
            {options.length === 0 ? (
              <Combobox.Empty>Nothing found</Combobox.Empty>
            ) : (
              <>{options}</>
            )}
          </ScrollArea.Autosize>
        </Combobox.Options>
      </Combobox.Dropdown>
    </Combobox>
  );
}

export default PhoneNumberCodeSelect;
