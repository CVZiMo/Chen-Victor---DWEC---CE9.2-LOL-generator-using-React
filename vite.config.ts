import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react()],

    base: "/Chen-Victor---DWEC---CE9.2-LOL-generator-using-React/",

    // Generate the production files inside the docs folder.
    build: {
        outDir: "docs"
    }
});