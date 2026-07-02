import { readJson, writeJson } from "./io.js";
import {
  lowGradeEvent,
  lowAvgEvent,
  removeLowAvg,
  removeLowGrade,
  warEvent,
} from "./events.js";

export async function createSoldier(idSoldier, name) {
  try {
    const soldiers = await readJson("soldiers.json");
    if (Object.keys(soldiers).includes(idSoldier)) {
      throw new Error("ERROR: Id is already exists");
    }
    const soldier = {
      [idSoldier]: {
        name: name,
        lastGrade: null,
        avg: null,
        gradesCount: 0,
        activeEvents: [],
        familyLeave: [],
        schedule: await readJson("system.json"),
      },
    };

    const updetedSoldiers = Object.assign(soldiers, soldier);
    await writeJson("soldiers.json", updetedSoldiers);
    console.log("Created neew soldier successfully");
  } catch (err) {
    console.log(err.message);
  }
}

export async function deleteSoldier(idSoldier) {
  try {
    const soldiers = await readJson("soldiers.json");
    if (!Object.keys(soldiers).includes(idSoldier)) {
      throw new Error("ERROR: Soldier is not found");
    }
    delete soldiers[idSoldier];
    await writeJson("soldiers.json", soldiers);
    console.log("Deleted soldier successfully");
  } catch (err) {
    console.log(err.message);
  }
}

export async function showAllSoldiers() {
  try {
    const soldiers = await readJson("soldiers.json");
    for (const value of Object.values(soldiers)) {
      console.log("***************");
      console.log("soldier name: " + value.name);
      console.log("grades average: " + value.avg);
      console.log("active events: " + value.activeEvents);
    }
  } catch (err) {
    console.log(err.message);
  }
}

export async function addGrade(idSoldier, grade) {
  try {
    const soldiers = await readJson("soldiers.json");
    if (!Object.keys(soldiers).includes(idSoldier)) {
      throw new Error("ERROR: Soldier not found");
    }
    soldiers[idSoldier].lastGrade = grade;
    const avg = soldiers[idSoldier].avg;
    const countGread = soldiers[idSoldier].gradesCount;
    soldiers[idSoldier].avg = (avg * countGread + grade) / (countGread + 1);
    soldiers[idSoldier].gradesCount += 1;
    if (soldiers[idSoldier].activeEvents.includes("lowGrade")) {
      removeLowGrade(soldiers[idSoldier]);
    }
    if (soldiers[idSoldier].activeEvents.includes("lowAverage")) {
      removeLowAvg(soldiers[idSoldier]);
    }
    if (soldiers[idSoldier].avg < 70) {
      lowAvgEvent(soldiers[idSoldier]);
    }
    if (grade < 70) {
      lowGradeEvent(soldiers[idSoldier]);
    }
    await writeJson("soldiers.json", soldiers);
    console.log("Added grade successfully");
  } catch (err) {
    console.log(err.message);
  }
}

export async function getSoldierSchedule(idSoldier) {
  try {
    const soldiers = await readJson("soldiers.json");
    if (!Object.keys(soldiers).includes(idSoldier)) {
      throw new Error("ERROR: Soldier not found");
    }
    console.log(soldiers[idSoldier].schedule);
  } catch (err) {
    console.log(err.message);
  }
}

export async function updateWar() {
  try {
    const soldiers = await readJson("soldiers.json");
    for (const key in soldiers) {
      warEvent(soldiers[key]);
    }
    await writeJson("soldiers.json", soldiers);
    console.log("Updated war successfully");
  } catch (err) {
    console.log(err.message);
  }
}
