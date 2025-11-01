import express from "express"
import mongoose from "mongoose"
import ProductRoutes from "./routes/product"
import CategoryRoutes from './routes/category'
import HashtagRoutes from './routes/hashtag'
import cors from "cors"
const app = express();
app.use(express.json())

app.use(cors())
app.use(cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}))
const MONGOOSE_URL = "mongodb://127.0.0.1:27017"

mongoose.connect(MONGOOSE_URL, {
    dbName: "news-1"
})
    .then(() => { console.log("Database connected") })
    .catch((err) => { console.error(err) })

app.use("/product", ProductRoutes)
app.use("/category", CategoryRoutes)
app.use("/hashtag", HashtagRoutes)
app.listen(8080, () => {
    console.log("Server listening in http://localhost:8080")
})