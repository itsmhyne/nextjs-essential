import React from "react";

export default function dashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main>
      <header className="border-b p-7 border-slate-100">Sidebar</header>
      {children}
    </main>
  );
}
