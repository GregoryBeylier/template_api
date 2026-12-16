import "dotenv/config";
import express from "express"; 

const app = express(); 
app.use(express.json()); 

const apiRouter = express.Router()

apiRouter.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api", apiRouter);

app.listen(process.env.PORT, (error) => {
    if (error) {
        console.log("error imossible connect")
    } else {
        return console.log("conect")
    }
})