import sharp from "sharp";

const optimizeImage= async(imageURL: string) => {
    try {
        await sharp(imageURL)
        .jpeg({
            quality: 80,
        })
        .toFile("output.jpg")
    } catch (error) {
        console.log(error);
    }
}