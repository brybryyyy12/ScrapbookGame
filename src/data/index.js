import chapter1 from "./chapter1.js";
import chapter2 from "./chapter2.js";
import chapter3 from "./chapter3.js";
import chapter4 from "./chapter4.js";
import chapter5 from "./chapter5.js";
import chapter6 from "./chapter6.js";
import { sceneEnabled } from "./sceneAvailability.js";

export const chapters = [chapter1, chapter2, chapter3, chapter4, chapter5, chapter6];
export const TOTAL_PAGES = chapters.reduce((total, chapter) => total + chapter.pages.filter(sceneEnabled).length, 0);
