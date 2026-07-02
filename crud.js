import { readJson, writeJson } from "./io.js";

async function createSoldier(idSoldier, name) {
  try {
    const soldiers = await readJson("soldiers.json");
    if (Object.keys(soldiers).includes(idSoldier)) {
      throw new Error("Id is already exists");
    }
    const soldier = {
      [idSoldier]: {
        name: name,
        lastGrade: null,
        avg: null,
        activeEvents: [],
        familyLeave: [],
        schedule: await readJson("system.json"),
      },
    };

    const updetedSoldiers = Object.assign(soldiers, soldier);
    await writeJson("soldiers.json", updetedSoldiers);
  } catch (err) {
    console.log(err.message);
  }
}
createSoldier("123459", "david");
