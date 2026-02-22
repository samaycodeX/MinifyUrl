import { Router } from "express";
import { registerUser, loginUser, logoutUser, getCurrentUser, updateProfile,} from "../controllers/user.controller.js";
import { uploadFiles } from "../middlewares/multer.middleware.js"
import isAuthenticated from "../middlewares/auth.middleware.js";


const router = Router();
router.post('/register',registerUser);
router.post('/login', loginUser);
router.get('/logout', logoutUser);
router.get('/me',isAuthenticated, getCurrentUser);
router.post('/update', isAuthenticated, uploadFiles, updateProfile)
export default router;