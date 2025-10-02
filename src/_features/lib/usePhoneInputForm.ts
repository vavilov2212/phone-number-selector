import { z } from "zod";
import { isPossiblePhoneNumber, isValidPhoneNumber } from "libphonenumber-js";
import { useForm } from "@mantine/form";
import { zod4Resolver } from "mantine-form-zod-resolver";
import { IFormValues } from "../types";

const formSchema = z.object({
  phone: z
    .object({
      countryCallingCode: z.string().nonempty("Phone number code is required"),
      nationalNumber: z.string().nonempty("Phone number is required"),
    })
    .refine(
      (value) =>
        isValidPhoneNumber(
          `${value.countryCallingCode}${value.nationalNumber}`
        ) ||
        isPossiblePhoneNumber(
          `${value.countryCallingCode}${value.nationalNumber}`
        ),
      {
        message: "Please enter a valid phone number",
      }
    ),
});

export const usePhoneInputForm = () => {
  const form = useForm<IFormValues>({
    mode: "uncontrolled",
    initialValues: {
      phone: {
        countryCallingCode: "",
        nationalNumber: "",
      },
    },
    validate: zod4Resolver(formSchema),
    validateInputOnBlur: true,
    validateInputOnChange: true,
  });
  
  return {
    form,
    values: form.values,
    isValid: form.isValid(),
    reset: form.reset,
    setFieldValue: form.setFieldValue,
  };
};
