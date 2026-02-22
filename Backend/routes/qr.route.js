import { Router } from "express"
import isAuthenticated from "../middlewares/auth.middleware.js"
import { deleteQR, generateQrCode, getAllQRs } from "../controllers/qr.controller.js"


const router = Router();

router.post("/createQR", isAuthenticated, generateQrCode)
router.get('/getQrs', isAuthenticated, getAllQRs )
router.delete('/delete/:id', isAuthenticated, deleteQR )


export default router;