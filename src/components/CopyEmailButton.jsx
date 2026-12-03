import { useState } from "react";
import { contact } from "../data/contact.js";

// A button that copies your email address and briefly says "Copied ✓".
// className lets each page choose how it looks (default: normal button).
export default function CopyEmailButton({ className = "btn" }) {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email); // put the email on the clipboard
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);           // switch back after 2 seconds
    } catch {
      // Clipboard blocked: fall back to opening the email app
      window.location.href = `mailto:${contact.email}`;
    }
  }

  return (
    <button type="button" className={className} onClick={copyEmail} aria-live="polite">
      {copied ? "Copied ✓" : "Copy email"}
    </button>
  );
}