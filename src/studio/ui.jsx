import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { ArrowRight } from "@phosphor-icons/react/dist/csr/ArrowRight";

import { ArrowUp } from "@phosphor-icons/react/dist/csr/ArrowUp";
import { Plus } from "@phosphor-icons/react/dist/csr/Plus";
import { X } from "@phosphor-icons/react/dist/csr/X";
import { List } from "@phosphor-icons/react/dist/csr/List";
import { Check } from "@phosphor-icons/react/dist/csr/Check";
import { Copy } from "@phosphor-icons/react/dist/csr/Copy";
import { PencilSimple } from "@phosphor-icons/react/dist/csr/PencilSimple";

const icons = {
  out: ArrowUpRight,
  next: ArrowRight,
  top: ArrowUp,
  more: Plus,
  close: X,
  menu: List,
  check: Check,
  copy: Copy,
  edit: PencilSimple,
};
export function Icon({ name = "out", className = "" }) {
  const Symbol = icons[name];
  return (
    <Symbol
      aria-hidden="true"
      className={"icon " + className}
      weight="regular"
    />
  );
}
export function Brand() {
  return (
    <a
      className="brand"
      href="#top"
      aria-label="Second Sight Technologies home"
    >
      <Image unoptimized src="/images/mark.png" width="40" height="42" alt="" />
      Second Sight Technologies
    </a>
  );
}
export function Header() {
  const [open, show] = useState(false);
  const bar = useRef(null),
    toggle = useRef(null);
  useEffect(() => {
    if (!open) return;
    function escape(e) {
      if (e.key === "Escape") {
        show(false);
        toggle.current?.focus();
      }
    }
    function outside(e) {
      if (!bar.current?.contains(e.target)) show(false);
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);
  return (
    <header
      ref={bar}
      className="header"
      onClick={(event) => {
        const target = event.target.closest("a");
        if (open && target?.hash === "#contact")
          toggle.current?.focus({ preventScroll: true });
        if (target) show(false);
      }}
    >
      <Brand />
      <button
        ref={toggle}
        type="button"
        className="menu"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="nav"
        onClick={() => show(!open)}
      >
        <Icon name={open ? "close" : "menu"} />
      </button>
      <nav aria-label="Main" id="nav" className={open ? "is-open" : ""}>
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href="#contact">
          Contact <Icon />
        </a>
      </nav>
    </header>
  );
}
export function Modal({ title, close, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    const returnTo = document.activeElement;
    dialog.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = old;
      if (returnTo instanceof HTMLElement && returnTo.isConnected)
        returnTo.focus({ preventScroll: true });
    };
  }, []);
  useEffect(() => {
    ref.current.querySelector(".panel-body").scrollTop = 0;
    ref.current.querySelector("h2")?.focus({ preventScroll: true });
  }, [title]);
  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby="panel-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) {
          const b = ref.current.getBoundingClientRect();
          if (
            e.clientX < b.left ||
            e.clientX > b.right ||
            e.clientY < b.top ||
            e.clientY > b.bottom
          )
            close();
        }
      }}
    >
      <button
        type="button"
        className="close"
        aria-label="Close"
        onClick={close}
      >
        <Icon name="close" />
      </button>
      <div className="panel-body">{children}</div>
    </dialog>
  );
}
