import { readdir } from "fs/promises";
import path from "path";

async function runAllSeeders() {
  const seedsDir = path.resolve(__dirname); // folder containing seed files
  const files = await readdir(seedsDir);

  // Only pick files ending with `.seed.ts`
  const seedFiles = files.filter((file) => file.endsWith(".seeder.ts"));

  for (const file of seedFiles) {
    const seederPath = path.join(seedsDir, file);
    console.log(`Running seeder: ${file}`);

    // Import the seeder dynamically
    const seedModule = await import(seederPath);

    // Try to call default export or named export
    if (typeof seedModule.default === "function") {
      await seedModule.default();
    } else {
      // Run first exported function (common for named exports)
      const fn = Object.values(seedModule).find((f) => typeof f === "function");
      if (fn) await fn();
    }
  }

  console.log("All seeders executed.");
}

runAllSeeders().catch((err) => {
  console.error("Seeder runner failed:", err);
});
