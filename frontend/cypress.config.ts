import { defineConfig } from "cypress";
import { addCucumberPreprocessorPlugin } from "@badeball/cypress-cucumber-preprocessor";
import createBundler from "@bahmutov/cypress-esbuild-preprocessor";
import { createEsbuildPlugin } from "@badeball/cypress-cucumber-preprocessor/esbuild";
import fs from "fs";
import path from "path";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:3000",
    specPattern: "**/*.feature",

    async setupNodeEvents(on, config) {
      // --- Cucumber + Esbuild Ayarları ---
      await addCucumberPreprocessorPlugin(on, config);
      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        })
      );

      // --- Video Yönetimi ---
      on("after:spec", (spec, results) => {
        if (!results || !results.video) return;

        const videoPath = results.video;
        const dir = path.dirname(videoPath);
        const baseName = path.basename(spec.relative).replace(".feature", "");
        const passVideoPath = path.join(dir, `${baseName}_PASS.mp4`);

        try {
          if (results.stats.failures > 0) {
            // Başarısız videoları sil
            fs.unlinkSync(videoPath);
            console.log(`🧹 HATALI test videosu silindi: ${videoPath}`);
          } else {
            // Başarılı videoları yeniden adlandır
            fs.renameSync(videoPath, passVideoPath);
            console.log(`🎥 BAŞARILI test videosu kaydedildi: ${passVideoPath}`);
          }
        } catch (err) {
          console.error("🎬 Video işlemi sırasında hata:", err);
        }
      });

      return config;
    },
  },

  // --- Genel Ayarlar ---
  video: true,
  viewportWidth: 1280,
  viewportHeight: 720,
  videoCompression: false,
  retries: 0,
});
