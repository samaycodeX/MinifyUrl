import { Router } from "express";
import { createShortUrl, deleteUrl, getAllUrls, redirectToLongUrl } from "../controllers/url.controller.js";
import isAuthenticated from "../middlewares/auth.middleware.js";

const router = Router();

router.post('/createUrl',isAuthenticated, createShortUrl )
router.get('/s/:id', redirectToLongUrl )
router.get('/getUrls', isAuthenticated, getAllUrls )
router.delete('/delete/:id', isAuthenticated, deleteUrl )
 
export default router;