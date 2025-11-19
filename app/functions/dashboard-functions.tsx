import { Menu } from "../types/Menu";
import { Settings } from "../types/Settings";

export async function getHeaderMenu(): Promise<Menu[]> {
  const res = await fetch("http://localhost:3001/menu");
  const menu = await res.json();

  return menu;
}

export async function getSettings(): Promise<Settings> {
  const res = await fetch("http://localhost:3001/settings");
  const settings = await res.json();

  return settings;
}
