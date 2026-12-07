import { existsSync } from "node:fs";
import path from "node:path";
import { RESUME_PATH } from "@/lib/data";

// Server only: true once the résumé file has been added to public/.
export const hasResume = () => existsSync(path.join(process.cwd(), "public", RESUME_PATH));
