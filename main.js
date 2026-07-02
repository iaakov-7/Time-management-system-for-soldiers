import input from "analiza-sync";
import {
  createSoldier,
  showAllSoldiers,
  deleteSoldier,
  addGrade,
  updateWar,
  getSoldierSchedule,
} from "./crud.js";
function showMenu() {
  console.log(`Welcome To Time Soldiers Management
    1. add new soldier
    2. show all soldiers
    3. removw soldier
    4. add grade to soldier event
    5. add war with Airan event
    6. show soldier schedule
    0. exit`);
}

async function maim() {
  let noExit = true;
  while (noExit) {
    showMenu();
    const action = input("Enter your choice: ");
    switch (action) {
      case "1":
        const id = input("Enter soldier id: ");
        const name = input("Enter soldier name: ");
        await createSoldier(id, name);
        break;
      case "2":
        await showAllSoldiers();
        break;
      case "3": {
        const id = input("Enter soldier id: ");
        await deleteSoldier(id);
        break;
      }
      case "4": {
        const id = input("Enter soldier id: ");
        const grade = Number(input("Enter grade: "));
        await addGrade(id, grade);
        break;
      }
      case "5":
        const update = await updateWar();
        break;
      case "6": {
        const id = input("Enter soldier id: ");
        await getSoldierSchedule(id);
        break;
      }
      case "0":
        noExit = false;
        break;
      default:
        console.log("Numbers 0 - 6 only!!");
    }
  }
}

maim();
