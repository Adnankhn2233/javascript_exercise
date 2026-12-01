import { describe, it, expect } from "vitest";
import { canMove }  from "../src/recall_tool/stages";
import { Stage } from "../src/recall_tool/stages";

const allStages: Stage[] = [
    "Enquiry","Consult booked","Consult done","In progress","Completed", "Alumni", "No-show", "Paused","Stalled","Recall due","Lost","Paused"
];

const openStages: Stage[] = [
    "Enquiry", "Consult booked", "Consult done", "In progress",
    "Completed", "No-show", "Stalled", "Recall due",

];

describe("canMove",()=>{

    it("Allows enquiry to consult booked",()=>{
        expect(canMove("Enquiry","Consult booked")).toBe(true)
    });
    it("Allows ")
})

