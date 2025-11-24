import { GoogleGenAI } from "@google/genai";
import { ArtStyle, AspectRatio, ReferenceImage } from "../types";

// Initialize the client
// The API key must be obtained from process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Maps the user-selected aspect ratio to the closest supported API aspect ratio.
 * Supported API values: "1:1", "3:4", "4:3", "9:16", "16:9"
 */
const mapAspectRatioToApi = (ratio: AspectRatio): string => {
  switch (ratio) {
    case AspectRatio.Square:
      return "1:1";
    case AspectRatio.Wide:
      return "16:9";
    case AspectRatio.Portrait:
      return "9:16";
    case AspectRatio.Tall:
      // 4:5 is not natively supported, mapping to closest vertical format 3:4
      // We will also include "4:5 aspect ratio" in the prompt text as a hint.
      return "3:4"; 
    case AspectRatio.Classic:
      // 3:2 is not natively supported, mapping to closest horizontal format 4:3
      return "4:3"; 
    default:
      return "1:1";
  }
};

export const generateImage = async (
  prompt: string,
  style: ArtStyle,
  aspectRatio: AspectRatio,
  referenceImage?: ReferenceImage
): Promise<string> => {
  try {
    // Construct a comprehensive prompt
    let fullPrompt = prompt;
    
    if (style !== ArtStyle.None) {
      fullPrompt += `, in the style of ${style}`;
    }

    // Add specific ratio hint if it's one of the non-native ones, 
    // although the config controls the canvas size.
    if (aspectRatio === AspectRatio.Tall) {
      fullPrompt += ", aspect ratio 4:5";
    } else if (aspectRatio === AspectRatio.Classic) {
      fullPrompt += ", aspect ratio 3:2";
    }

    const apiAspectRatio = mapAspectRatioToApi(aspectRatio);

    const parts: any[] = [];

    // If there is a reference image, add it as the first part (or before text)
    if (referenceImage) {
      parts.push({
        inlineData: {
          data: referenceImage.data,
          mimeType: referenceImage.mimeType,
        },
      });
    }

    // Add the text prompt
    parts.push({ text: fullPrompt });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image', // NanoBanana
      contents: {
        parts: parts,
      },
      config: {
        imageConfig: {
          aspectRatio: apiAspectRatio,
          // imageSize is not strictly supported for this model in all docs, defaulting to model standard
        },
      },
    });

    // Iterate through parts to find the image
    const responseParts = response.candidates?.[0]?.content?.parts;
    
    if (!responseParts) {
      throw new Error("No content returned from the model.");
    }

    for (const part of responseParts) {
      if (part.inlineData) {
        const base64EncodeString = part.inlineData.data;
        // The mimeType is usually image/png or image/jpeg
        const mimeType = part.inlineData.mimeType || 'image/png';
        return `data:${mimeType};base64,${base64EncodeString}`;
      }
    }

    // If we get here, no image was found in the response
    throw new Error("The model generated a response, but it did not contain an image.");

  } catch (error) {
    console.error("Gemini Image Generation Error:", error);
    throw error;
  }
};