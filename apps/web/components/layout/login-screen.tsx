"use client";

import { useState } from "react";
import Image from "next/image";
import { EyeIcon, EyeSlashIcon } from "@phosphor-icons/react";
import { ErrorNotice, FormField } from "@/components/shared/forms";
import { useWorkspace } from "@/features/workspace/provider";

export function LoginScreen() {
  const { login, loginError, busy } = useWorkspace();
  const [visible, setVisible] = useState(false);
  return (
    <main className="login">
      <div className="login-scene" aria-hidden="true">
        <Image
          className="login-backdrop"
          src="/photography/login-harvest.jpg"
          alt=""
          fill
          sizes="100vw"
          preload
          fetchPriority="high"
        />
      </div>
      <section className="login-card" aria-labelledby="login-title">
        <div className="login-brand">
          <Image
            className="login-logo"
            src="/logo/nirwaste-lockup-white.svg"
            alt="NIRWASTE"
            width={160}
            height={24}
            loading="eager"
          />
        </div>
        <div className="login-heading">
          <h1 id="login-title">Masuk ke ruang kerja</h1>
          <p className="login-subtitle">
            Akun dibuat oleh administrator lokasi Anda.
          </p>
        </div>
        <form className="login-form" onSubmit={(event) => void login(event)}>
          <FormField label="Email">
            <input
              name="email"
              type="email"
              autoComplete="username"
              maxLength={320}
              required
              aria-describedby={loginError ? "login-error" : undefined}
            />
          </FormField>
          <div className="field">
            <label htmlFor="login-password">Kata sandi</label>
            <div className="password-control">
              <input
                id="login-password"
                name="password"
                type={visible ? "text" : "password"}
                autoComplete="current-password"
                required
                aria-describedby={loginError ? "login-error" : undefined}
              />
              <button
                type="button"
                aria-label="Tampilkan kata sandi"
                aria-pressed={visible}
                aria-controls="login-password"
                onClick={() => setVisible(!visible)}
              >
                {visible ? (
                  <EyeSlashIcon size={20} aria-hidden="true" />
                ) : (
                  <EyeIcon size={20} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
          <button className="button primary" disabled={busy}>
            {busy ? "Memeriksa akun…" : "Masuk"}
          </button>
          <div id="login-error">
            <ErrorNotice error={loginError} />
          </div>
        </form>
      </section>
    </main>
  );
}
