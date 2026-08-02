import sharp from "sharp";

export const optimizeImage= async (imageURL: Buffer<ArrayBufferLike>) => {
    try {
        await sharp(imageURL)
        .jpeg({
            quality: 50,
        })
        .toFile("output.jpg");
    } catch (error) {
        console.log(error);
    }
};