import express, { json, urlencoded } from "express";
import { optimizeImage } from "./lib/optimize";
import multer from "multer";

const app = express();

const storage = multer.memoryStorage();
const upload = multer({storage})


app.use(express.static("public"));
app.use(json())
app.use(urlencoded({extended: true}))

app.post("/", async (req, res) => {
    console.log(req.body);
    const {image} = req.body;
    await optimizeImage(image)
    res.json({ok: true})
})

app.listen(3000, () => {
    console.log("server running on port 3000");
})