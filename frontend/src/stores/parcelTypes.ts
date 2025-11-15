import * as z from "zod";

export const parcelFormSchema = z.object({
  trackingCode: z.string(),
  weight: z.number(),
});
export type ParcelFormData = z.infer<typeof parcelFormSchema>;
export const defaultParcelFormData: ParcelFormData = {
  trackingCode: "",
  weight: 1,
};

export type ParcelStore = {
  formData: ParcelFormData;
};
