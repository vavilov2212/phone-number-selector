export interface IFormValues extends Record<string, unknown> {
  phone: {
    countryCallingCode: string;
    nationalNumber: string;
  };
};