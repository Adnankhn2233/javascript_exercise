export type Stage = "Enquiry" | "Consult booked" | "Consult done" | "In progress" | "Completed" | "Alumni" | "No-show"
                    | "Stalled" | "Recall due" | "Lost" | "Paused";


const allowed: Record<Stage, Stage[]> = {
  "Enquiry": ["Consult booked", "Lost","Paused"],          // T2, T3           
  "Consult booked": ["Consult done", "No-show", "Paused"],    // T4, T5, T20
  "Consult done": ["In progress", "Lost", "Paused"],           // T6, T7, T20
  "In progress": [  "Completed","No-show", "Stalled", "Paused"],             // T8, T9, T10, T20
  "Completed": ["Alumni","Paused"],                       // T15, T20
  "Alumni": [ /* TODO */ ],
  "No-show": ["Consult booked", "In progress", "Lost", "Paused"],  // T12 , T20 //No-show: it can go back to Consult booked and In progress (T11).
  "Stalled": [ "In progress","Lost", "Paused" ],    // T13, T14, T20
  "Recall due": [ "In progress", "Lost", "Paused" ],   // T17, T18, T20
  "Lost": [ "Enquiry", "Consult booked"],                      // T19
  "Paused": ["Enquiry", "Consult booked", "Consult done", "In progress","Completed", "No-show", "Stalled", "Recall due",],  // T21 // Paused: it can go to any of the 8 open stages (T21),, so it allows every open stage.
};

export function canMove(from: Stage, to: Stage): boolean {
  return allowed[from].includes(to);
}