import express from "express"
import routes from "../controllers/routes.ts"

const app = express()

app.use(express.json())
app.use(express.urlencoded())

app.use("/api/bicycle",routes)

const PORT = 3000

app.listen(PORT, () => {
    console.log(`Fut a szerver a ${PORT} porton`)
})