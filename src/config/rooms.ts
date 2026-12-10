export const roomNames = [
  "Living Room",
  "Bedroom",
  "Nursery",
  "Striped Ceilings",
  "Wallpaper",
] as const;
export type Room = (typeof roomNames)[number];
export const roomPath = (room: Room) =>
  "/" + room.toLowerCase().replaceAll(" ", "-");
export const roomColors: Record<Room, string> = {
  "Living Room": "bg-accent text-on-primary",
  Bedroom: "bg-secondary-container text-primary",
  Nursery: "bg-tertiary-container text-primary",
  "Striped Ceilings": "bg-dark-section text-on-primary",
  Wallpaper: "bg-editorial-deep text-on-primary",
};
export const pinterest = "https://www.pinterest.com/funhausdecorideas/";
