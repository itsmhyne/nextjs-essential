import { getSettings } from "./functions/dashboard-functions";

export async function Footer() {
  const setting = await getSettings();
  return (
    <>
      <footer className="mt-2 py-2 border-t border-white mb-auto">
        Copyright &copy; {setting.siteName}
      </footer>
    </>
  );
}
