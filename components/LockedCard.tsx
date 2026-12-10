"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { lockedPassword } from "@/content/site";
import type { Dictionary, Lang, Slug } from "@/content/types";
import styles from "./LockedCard.module.css";

type Props = {
  slug: Slug; lang: Lang; copy: Dictionary["home"]["password"]; title: string;
  className: string; children: ReactNode;
};

/** A card that asks for a password (Figma "need-pw-popup") before opening its project */
export function LockedCard({ slug, lang, copy, title, className, children }: Props) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [wrong, setWrong] = useState(false);

  const open = () => {
    setWrong(false);
    dialog.current?.showModal();
    input.current?.focus();
  };
  const close = () => {
    const el = dialog.current;
    if (!el?.open) return;
    // Play the closing transition before the dialog leaves the top layer
    el.dataset.closing = "true";
    setTimeout(() => {
      delete el.dataset.closing;
      el.close();
      if (input.current) input.current.value = "";
    }, 200);
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (input.current?.value === lockedPassword) {
      router.push(`/${lang}/work/${slug}`);
      return;
    }
    setWrong(false);
    // Restart the shake on every wrong try
    requestAnimationFrame(() => setWrong(true));
    input.current?.select();
  };

  return (
    <>
      <article
        className={`${className} ${styles.card}`} data-cursor="pill" role="button" tabIndex={0} aria-haspopup="dialog"
        aria-label={`${title}, ${copy.label}`}
        onClick={open}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(); }
        }}
      >
        {children}
      </article>
      <dialog
        ref={dialog} className={styles.dialog} aria-label={copy.label}
        onCancel={(event) => { event.preventDefault(); close(); }}
        // A click on the dimmed backdrop lands on the dialog element itself
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}
      >
        <form className={styles.panel} onSubmit={submit}>
          <input
            ref={input} className={`${styles.field} ${wrong ? styles.wrong : ""}`} type="password"
            placeholder={copy.placeholder} aria-label={copy.label} aria-invalid={wrong || undefined}
            autoComplete="off" onAnimationEnd={() => setWrong(false)}
          />
          {/* Figma "icons" component, enter variant: dark 40px circle with an arrow */}
          <button type="submit" className={styles.submit} aria-label={copy.submit}>
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
              <rect width="40" height="40" rx="20" fill="var(--color-text-primary)" />
              <path d="M14.4 20.648V19.384H23.664L18.992 14.968L19.84 14.104L25.6 19.64V20.344L19.84 25.896L18.976 25.016L23.616 20.648H14.4Z" fill="var(--color-bg)" />
            </svg>
          </button>
          {/* Figma "Notebook" icon: 40px outlined circle with a cross */}
          <button type="button" className={styles.close} aria-label={copy.close} onClick={close}>
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
              <rect x="0.5" y="0.5" width="39" height="39" rx="19.5" stroke="var(--color-border-subtle)" />
              <path d="M25 15L20 20L25 25M15 15L20 20L15 25" stroke="currentColor" strokeWidth="1.2" strokeLinecap="square" strokeLinejoin="round" />
            </svg>
          </button>
          <p className={styles.status} role="status">{wrong ? copy.wrong : ""}</p>
        </form>
      </dialog>
    </>
  );
}
