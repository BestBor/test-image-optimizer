import express, { json, urlencoded } from "express";
import { optimizeImage } from "./lib/optimize";
import multer from "multer";

const app = express();

const storage = multer.memoryStorage();
const upload = multer({storage})

app.use(express.static("public"));
app.use(json())
app.use(urlencoded({extended: true}))

app.post("/upload", upload.single("image"), async (req, res) => {
    if(!req.file) {
        return res.json({ok: false, msg: "No se puede leer req.file"})
    }

    const {buffer} = req.file
    if (!buffer) {
        return res.json({ok: false, msg: "No se puede leer el buffer"})
    }
    
    try {
        const optBuffer = await optimizeImage(buffer)
        res.set("Content-Type", "image/jpeg");
        res.set("Content-Disposition", "attachment; filename=optimized-image.jpg")
        res.send(optBuffer)
    } catch (error) {
        console.log(error);
        res.json({ok: false})
    }
})

app.listen(3000, () => {
    console.log("server running on port 3000");
})