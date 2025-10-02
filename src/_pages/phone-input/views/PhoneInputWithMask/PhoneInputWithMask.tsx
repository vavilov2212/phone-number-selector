"use client";

import { Button, Stack } from "@mantine/core";
import { PhoneNumberInput } from "../../components";
import { usePhoneInputForm } from "@features/lib";

const PhoneInputPageWithMask = () => {
  const { form } = usePhoneInputForm();

  const handleSubmit = form.onSubmit((values) =>
    alert(
      `Sign in form has been submitted with country code: ${values.phone.countryCallingCode} and number: ${values.phone.nationalNumber}`
    )
  );
  const disabled = !form.isValid();

  return (
    <form target="#" onSubmit={handleSubmit} noValidate>
      <Stack gap={16} p={16} maw={400}>
        <Stack gap={16}>
          <PhoneNumberInput
            value={form.values.phone}
            setValue={(value) => form.setFieldValue("phone", value)}
            inputProps={{
              size: "l",
              label: "Phone number using mask.",
              error: form.errors.phone,
            }}
          />
        </Stack>
        <Button type="submit" disabled={disabled} fullWidth>
          Submit
        </Button>
      </Stack>
    </form>
  );
};

export default PhoneInputPageWithMask;
