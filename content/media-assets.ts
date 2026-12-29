export interface MediaAsset {
  src: string
  width: number
  height: number
  /** CSS object-position when the slot crops the asset. */
  position?: string
}

/**
 * Slot id → delivered asset. A slot with no entry renders the branded placeholder.
 */
export const MEDIA_ASSETS: Record<string, MediaAsset> = {
  "work.nutrifit.web": { src: "/media/work.nutrifit.web.webp", width: 1600, height: 1200 },
  "work.nutrifit.mobile": { src: "/media/work.nutrifit.mobile.webp", width: 1600, height: 1200 },
}
