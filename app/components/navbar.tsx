"use-client";
import Link from "next/link";
import { getHeaderMenu, getSettings } from "../functions/dashboard-functions";
import { Settings } from "../types/Settings";
import { use } from "react";
import { Menu } from "../types/Menu";

export function Navbar({
  settingPromise,
  menuPromise,
}: {
  settingPromise: Promise<Settings>;
  menuPromise: Promise<Menu[]>;
}) {
  const setting = use(settingPromise);
  const menu = use(menuPromise);

  return (
    <>
      <nav className="gap-3 flex items-center">
        <Link href="/about">About</Link>
        <Link href="/admin">Admin</Link>
        <Link href="/products">Produk</Link>
        <Link href="/post">Post</Link>
        {menu.map((menu) => (
          <Link href="/" key={menu.id}>
            {menu.name}
          </Link>
        ))}
        <Link href="/" className="ml-auto text-xl">
          {setting.siteName}
        </Link>
      </nav>
    </>
  );
}
