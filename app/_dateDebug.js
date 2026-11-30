import fs from "node:fs";

if (typeof window === "undefined") {
  const file =
    "C:/Users/Kao Viboth/AppData/Local/Temp/date-home-debug.txt";
  const nativeNow = () => Math.floor(performance.timeOrigin + performance.now());
  const workStoreSig = Symbol.for("@next/work-async-storage@16.4.2");
  const workUnitStoreSig = Symbol.for("@next/work-unit-async-storage@16.4.2");
  let count = 0;

  try {
    fs.appendFileSync(file, "\n===== DEBUG LOADED =====\n");
  } catch {}

  Date.now = function () {
    try {
      const workStore = globalThis[workStoreSig]?.getStore();
      const workUnitStore = globalThis[workUnitStoreSig]?.getStore();

      if (
        workStore &&
        workUnitStore &&
        typeof workUnitStore.type === "string" &&
        workUnitStore.type.startsWith("prerender") &&
        count < 1000
      ) {
        count++;
        fs.appendFileSync(
          file,
          "\n===== NOW " +
            count +
            " type=" +
            workUnitStore.type +
            " route=" +
            workStore.route +
            " =====\n" +
            new Error().stack +
            "\n",
        );
      }
    } catch {}

    return nativeNow();
  };
}
