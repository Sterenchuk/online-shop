import { SettingsNav } from "../components/SettingsNav";
import styles from "@/app/styles/settings.module.css";

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.settingsLayout}>
      <SettingsNav />
      <div className={styles.settingsContent}>{children}</div>
    </div>
  );
}
