import Link from "next/link";
import { Settings } from "./types/Settings";
import { getHeaderMenu, getSettings } from "./functions/dashboard-functions";
import { Navbar } from "./components/navbar";

export function Header() {
  const settings = getSettings();
  const menus = getHeaderMenu();
  return (
    <header className="border-b border-white p-7">
      <Navbar settingPromise={settings} menuPromise={menus} />
    </header>
  );
}
