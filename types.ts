export enum ArtStyle {
  None = "No Style",
  Photorealistic = "Photorealistic",
  Anime = "Anime",
  Cinematic = "Cinematic",
  Surreal = "Surreal",
  Watercolor = "Watercolor",
  Moebius = "Moebius",
  HyperRealistic = "Hyper-realistic",
  Cyberpunk = "Cyberpunk",
  OilPainting = "Oil Painting",
  Sketch = "Pencil Sketch",
  PixelArt = "Pixel Art",
  Fantasy = "Fantasy"
}

export enum AspectRatio {
  Square = "1:1",
  Wide = "16:9",
  Portrait = "9:16",
  Tall = "4:5", // Note: Mapped to closest API supported ratio
  Classic = "3:2" // Note: Mapped to closest API supported ratio
}

export interface GeneratedImage {
  url: string;
  prompt: string;
  style: ArtStyle;
  ratio: AspectRatio;
  timestamp: number;
}

export interface ReferenceImage {
  data: string; // Base64 encoded string (raw data without prefix)
  mimeType: string;
}

export interface GenerationConfig {
  prompt: string;
  style: ArtStyle;
  aspectRatio: AspectRatio;
  referenceImage?: ReferenceImage;
}