import multer from "multer";
import { extname } from "path";
export const storage = multer.diskStorage({
    destination: "./uploads",
    filename: (req, file, cb) => {
        const uniqueName = file.fieldname + "-" + Date.now();
        const ext = extname(file.originalname);
        cb(null, `${uniqueName}${ext}`);
    }
});
export const uploads = multer({ storage });
//# sourceMappingURL=multer.js.map