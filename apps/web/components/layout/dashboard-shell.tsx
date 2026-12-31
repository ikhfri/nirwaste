"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { ListIcon, XIcon } from "@phosphor-icons/react";
import { useWorkspace } from "@/features/workspace/provider";
import { LoginScreen } from "./login-screen";
import { ContextBar } from "@/components/layout/context-bar";
import { PageHeader } from "@/components/layout/page-header";
import { PrimaryNavigation } from "@/components/layout/primary-navigation";
import { Empty, ErrorNotice, SuccessNotice } from "@/components/shared/forms";

const pageTitle: Record<string, string> = {
  "/": "Ringkasan",
  "/inventory": "Persediaan",
  "/demand": "Permintaan",
  "/waste": "Limbah",
  "/forecast": "Prediksi & Risiko",
  "/procurement": "Pengadaan",
  "/agent": "Asisten AI",
};

export function DashboardShell({ children }: { children: ReactNode }) {
  const {
    pathname,
    session,
    loadingSession,
    selectedLocation,
    statusMessage,
    setStatusMessage,
    pageError,
    pageLoading,
  } = useWorkspace();
  const [mobileNav, setMobileNav] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileNav) return;
    const wide = window.matchMedia("(min-width: 961px)");
    const closeOnResize = () => {
      if (wide.matches) setMobileNav(false);
    };
    wide.addEventListener("change", closeOnResize);
    document
      .querySelector<HTMLElement>(".sidebar.open [aria-current='page']")
      ?.focus();
    const returnTarget = trigger.current;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileNav(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      wide.removeEventListener("change", closeOnResize);
      document.removeEventListener("keydown", closeOnEscape);
      if (!wide.matches) returnTarget?.focus();
    };
  }, [mobileNav]);

  if (loadingSession)
    return (
      <main className="session-check" aria-busy="true">
        <Image
          src="/logo/nirwaste-mark.svg"
          alt=""
          width={36}
          height={36}
          loading="eager"
        />
        <p className="muted small" role="status">
          Memeriksa sesi…
        </p>
      </main>
    );

  if (!session) return <LoginScreen />;

  return (
    <>
      <a className="skip-link" href="#main-content">
        Lewati ke konten
      </a>
      <PrimaryNavigation open={mobileNav} onClose={() => setMobileNav(false)} />
      <div className="main-frame" inert={mobileNav}>
        <header className="mobile-bar">
          <Image
            src="/logo/nirwaste-lockup.svg"
            alt="NIRWASTE"
            width={124}
            height={19}
          />
          <button
            ref={trigger}
            aria-controls="primary-navigation"
            aria-expanded={mobileNav}
            onClick={() => setMobileNav(true)}
          >
            <ListIcon size={22} aria-hidden="true" />
            Menu
          </button>
        </header>
        <main id="main-content" className="content" tabIndex={-1}>
          <div className="notice-dock">
            <ErrorNotice error={pageError} />
            {statusMessage && (
              <div className="dismissible">
                <SuccessNotice value={statusMessage} />
                <button
                  className="icon-button"
                  aria-label="Tutup pemberitahuan"
                  onClick={() => setStatusMessage("")}
                >
                  <XIcon size={18} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
          <ContextBar />
          {!pageLoading && !selectedLocation ? (
            <>
              <PageHeader title={pageTitle[pathname] ?? "Ringkasan"} />
              <section className="band">
                <Empty>
                  Akun ini belum memiliki lokasi. Hubungi administrator untuk
                  mendapatkan akses.
                </Empty>
              </section>
            </>
          ) : (
            children
          )}
        </main>
      </div>
    </>
  );
}
