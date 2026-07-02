import { escape } from "node:querystring";

export function lowAvgEvent(soldier) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (const day of soldier["schedule"]) {
    if (new Date(day["date"]) >= today) {
      if (day["day"] === "Monday" || day["day"] === "Wednesday") {
        day["end"] = "20:00";
      }
    }
  }
  soldier.activeEvents.push("lowAverage");
}

export function lowGradeEvent(soldier) {
  let count = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (const day of soldier["schedule"]) {
    if (new Date(day["date"]) >= today) {
      if (count >= 2) {
        break;
      }
      if (day["day"] === "Monday" || day["day"] === "Wednesday") {
        day["end"] = "20:00";
        count += 1;
      }
    }
  }

  soldier.activeEvents.push("lowGrade");
}

export function removeLowAvg(soldier) {
  for (const day of soldier["schedule"]) {
    if (day["day"] === "Monday" || day["day"] === "Wednesday") {
      day["end"] = "18:00";
    }
  }
  soldier.activeEvents = soldier.activeEvents.filter(
    (event) => event != "lowAverage",
  );
}

export function removeLowGrade(soldier) {
  for (const day of soldier["schedule"]) {
    if (day["day"] === "Monday" || day["day"] === "Wednesday") {
      day["end"] = "18:00";
    }
  }
  soldier.activeEvents = soldier.activeEvents.filter(
    (event) => event != "lowGrade",
  );
}

export function warEvent(soldier) {
  const today = new Date().toISOString().split("T")[0];
  for (const day of soldier.schedule) {
    if (day["date"] === today) {
      day["end"] = "17:00";
    }
  }
  soldier.activeEvents.push("AiranWar");
}
