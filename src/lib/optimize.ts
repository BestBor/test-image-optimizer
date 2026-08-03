import sharp from "sharp";

export const optimizeImage= async (imageURL: Buffer<ArrayBufferLike>) => {
    
    return await sharp(imageURL)
    .jpeg({
        quality: 75,
        mozjpeg: true,
        progressive: true,
    })
    .toBuffer();
};