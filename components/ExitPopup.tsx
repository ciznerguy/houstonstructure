"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { BUSINESS } from "@/lib/business";
import { isExitPopupQuiet, quietExitPopup } from "@/lib/exit-popup";
import { submitNetlifyForm } from "@/lib/netlify-forms";
import { readLeadContact, saveLeadContact } from "@/lib/lead-handoff";

// Opens once, on whichever comes first: the mouse leaving through the top of the
// window (desktop only, phones have no such signal), or two minutes on the site.
const FORM_NAME = "exit-popup";
const TIME_ON_SITE_MS = 2 * 60 * 1000;
const MIN_ON_PAGE_MS = 5 * 1000; // never in the face of somebody who just arrived on a page
const RETRY_MS = 5 * 1000;
// A fast mouse can leave with its last reported position still a few pixels inside the page.
const TOP_EDGE_PX = 20;
const QUIET_DAYS_AFTER_CLOSE = 7;

const START_KEY = "visit-start"; // sessionStorage: survives moving between pages

// These pages already are a form.
const SKIP_PATHS = ["/contact", "/estimate", "/cost-estimator", "/second-story-check"];

const IS_DEV = process.env.NODE_ENV === "development";

function visitStart(): number {
  try {
    const saved = Number(sessionStorage.getItem(START_KEY));
    if (saved) return saved;
    const now = Date.now();
    sessionStorage.setItem(START_KEY, String(now));
    return now;
  } catch {
    return Date.now();
  }
}

// For GA4, through GTM. submitNetlifyForm reports the lead itself separately.
function track(event: "exit_popup_open" | "exit_popup_close_unused" | "exit_popup_start" | "exit_popup_submit", trigger: string) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, popup_trigger: trigger });
}

function alreadyContacted(): boolean {
  if (readLeadContact()) return true;
  return (window.dataLayer ?? []).some((e) => e?.event === "form_submit_success");
}

// Never open unseen, and never cover a form somebody is in the middle of filling in.
function isBusy(): boolean {
  // A tab in the background: wait until they are back and can see it.
  if (document.hidden) return true;
  const el = document.activeElement;
  // Checkboxes do not count: the mobile menu is one, and keeps focus after a tap.
  if (el?.matches('input:not([type="checkbox"]):not([type="radio"]), textarea, select')) return true;
  const contact = document.querySelector<HTMLElement>('form[name="quick-contact"]');
  return Boolean(contact && contact.offsetParent);
}

const inputClass =
  "mt-1 w-full rounded-sm border border-slate-300 px-3 py-2 text-base outline-none focus:border-[#0B1F3A] sm:text-sm";

export default function ExitPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const shown = useRef(false);
  const started = useRef(false);
  const trigger = useRef("");
  const pressedBackdrop = useRef(false);
  const dialog = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const start = visitStart();
    if (shown.current || SKIP_PATHS.includes(pathname.replace(/\/$/, ""))) return;

    const arrived = Date.now();
    let timer: ReturnType<typeof setTimeout> | undefined;

    function tryOpen(by: "exit" | "time"): boolean {
      // On the dev server a past close is ignored, so the popup can be reviewed again.
      if (shown.current || (!IS_DEV && isExitPopupQuiet()) || alreadyContacted()) return true;
      if (isBusy()) return false;
      shown.current = true;
      trigger.current = by;
      quietExitPopup(QUIET_DAYS_AFTER_CLOSE);
      setOpen(true);
      track("exit_popup_open", by);
      return true;
    }

    function onTimer() {
      if (!tryOpen("time")) timer = setTimeout(onTimer, RETRY_MS);
    }

    function onMouseOut(e: MouseEvent) {
      if (e.relatedTarget || e.clientY > TOP_EDGE_PX) return;
      if (Date.now() - arrived < MIN_ON_PAGE_MS) return;
      tryOpen("exit");
    }

    timer = setTimeout(onTimer, Math.max(MIN_ON_PAGE_MS, start + TIME_ON_SITE_MS - Date.now()));
    document.addEventListener("mouseout", onMouseOut);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, [pathname]);

  function close() {
    setOpen(false);
    // Closed without typing anything. Started but never sent = start minus submit.
    if (!started.current) track("exit_popup_close_unused", trigger.current);
  }

  function markStarted() {
    if (started.current) return;
    started.current = true;
    track("exit_popup_start", trigger.current);
  }

  useEffect(() => {
    if (!open) return;
    const before = document.activeElement as HTMLElement | null;
    dialog.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      before?.focus?.();
    };
  }, [open]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const counted = await submitNetlifyForm(FORM_NAME, { name, email, phone, page: pathname });
      if (counted) track("exit_popup_submit", trigger.current);
      saveLeadContact({ name, email, phone });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    // Always in the DOM so Netlify's static form scanner finds the form; only visibility changes.
    <div
      className={`fixed inset-0 z-50 items-center justify-center bg-black/50 px-4 ${open ? "flex" : "hidden"}`}
      // Only a press that began on the backdrop closes it, so dragging to select text
      // in a field and letting go outside does not throw the form away.
      onMouseDown={(e) => {
        pressedBackdrop.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        if (pressedBackdrop.current && e.target === e.currentTarget) close();
      }}
    >
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="exit-popup-title"
        tabIndex={-1}
        className="relative max-h-[90vh] w-full max-w-sm overflow-y-auto rounded-sm bg-white p-6 shadow-xl outline-none"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center text-slate-500 hover:text-slate-800"
        >
          ✕
        </button>

        {status === "sent" ? (
          <div className="py-4 text-center">
            <p id="exit-popup-title" className="text-lg font-bold text-[#0B1F3A]">
              Thank you, we got your details
            </p>
            <p className="mt-1 text-sm text-slate-600">
              We&rsquo;ll get back to you the same business day.
            </p>
            <button
              type="button"
              onClick={close}
              className="mt-4 rounded-sm border border-slate-300 px-5 py-2 text-sm text-slate-600 hover:border-[#0B1F3A]"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <p className="text-sm font-semibold text-[#B8420F]">Before you go</p>
            <p id="exit-popup-title" className="pr-8 text-xl font-bold text-[#0B1F3A]">
              Planning work on your home?
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Leave your details and we&rsquo;ll call you to talk it through.
            </p>
            <form
              name={FORM_NAME}
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              onChange={markStarted}
              className="mt-4 grid gap-3"
            >
              <input type="hidden" name="form-name" value={FORM_NAME} />
              <input type="hidden" name="page" value={pathname} />
              <p hidden>
                <label>
                  Don&rsquo;t fill this out: <input name="bot-field" />
                </label>
              </p>
              <label className="text-sm font-medium text-slate-700">
                Name
                <input
                  required
                  name="name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Email
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Phone
                <input
                  required
                  type="tel"
                  name="phone"
                  autoComplete="tel-national"
                  inputMode="numeric"
                  pattern="[0-9]{10}"
                  title="Enter a 10-digit US phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, "").replace(/^1(?=\d{10})/, "").slice(0, 10))}
                  className={inputClass}
                />
              </label>

              {status === "error" && (
                <p role="alert" className="rounded-sm bg-[#F6E2D3] px-3 py-2 text-sm text-[#B8420F]">
                  Something went wrong sending that. Please call us instead.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-1 rounded-sm bg-[#EA580C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#c94b0a] disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Call me back"}
              </button>
            </form>
            <a
              href={BUSINESS.phoneHref}
              className="mt-4 block text-center text-sm text-slate-500 hover:text-[#0B1F3A]"
            >
              Or call {BUSINESS.phone}
            </a>
          </>
        )}
      </div>
    </div>
  );
}
