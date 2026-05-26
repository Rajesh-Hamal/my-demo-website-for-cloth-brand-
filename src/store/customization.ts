"use client";

import { create } from "zustand";
import type { CustomizationOptions, ProductTheme } from "@/types";

const defaultCustomization: CustomizationOptions = {
  color: "Sakura Pink",
  colorHex: "#FFB7C5",
  theme: "sakura",
  animeInspiration: "Original Design",
  fitting: "oversized",
  embroideryPlacement: "left-leg",
  customArtwork: false,
};

interface CustomizationState {
  options: CustomizationOptions;
  referenceImage: string | null;
  setColor: (name: string, hex: string) => void;
  setTheme: (theme: ProductTheme) => void;
  setAnimeInspiration: (value: string) => void;
  setFitting: (fitting: CustomizationOptions["fitting"]) => void;
  setEmbroideryPlacement: (
    placement: CustomizationOptions["embroideryPlacement"]
  ) => void;
  setCustomArtwork: (value: boolean) => void;
  setReferenceImage: (url: string | null) => void;
  reset: () => void;
}

export const useCustomizationStore = create<CustomizationState>((set) => ({
  options: defaultCustomization,
  referenceImage: null,

  setColor: (name, hex) =>
    set((s) => ({ options: { ...s.options, color: name, colorHex: hex } })),

  setTheme: (theme) => set((s) => ({ options: { ...s.options, theme } })),

  setAnimeInspiration: (animeInspiration) =>
    set((s) => ({ options: { ...s.options, animeInspiration } })),

  setFitting: (fitting) => set((s) => ({ options: { ...s.options, fitting } })),

  setEmbroideryPlacement: (embroideryPlacement) =>
    set((s) => ({ options: { ...s.options, embroideryPlacement } })),

  setCustomArtwork: (customArtwork) =>
    set((s) => ({ options: { ...s.options, customArtwork } })),

  setReferenceImage: (referenceImage) => set({ referenceImage }),

  reset: () =>
    set({ options: defaultCustomization, referenceImage: null }),
}));
