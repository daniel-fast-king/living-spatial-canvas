import { createFileRoute, Outlet, useLocation } from "@tanstack/react-router";
import { motion } from "motion/react";
import { AppShell } from "@/components/afg/AppShell";

export const Route = createFileRoute("/_app")({ component: Layout });

function Layout() {
  const { pathname } = useLocation();
  return (
    <AppShell>
      <motion.div key={pathname} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: "easeOut" }}>
        <Outlet />
      </motion.div>
    </AppShell>
  );
}
