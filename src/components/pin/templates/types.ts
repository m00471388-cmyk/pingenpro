import type { StyleOverrides } from "@/components/generate/types";

export interface PinTemplateProps {
  title: string;
  image: string;
  cta: string;
  siteName: string;
  siteUrl: string;
  items?: string[];
  styleOverrides?: StyleOverrides;
}
