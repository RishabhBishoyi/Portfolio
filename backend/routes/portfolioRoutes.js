import express from "express"
import { submitPortfolio } from "../controllers/portfolioController.js"

const router = express.Router()

router.post("/portfolio", submitPortfolio)

export default router