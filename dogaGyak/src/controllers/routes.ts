import {Router} from "express"
import {getBikes,getBikeById,addBike,reWriteBike,deleteBike} from "./controller.ts"

const router = Router()

router.get("/",getBikes)
router.get("/:id",getBikeById)
router.post("/",addBike)
router.put("/:id",reWriteBike)
router.delete("/:id",deleteBike)


export default router