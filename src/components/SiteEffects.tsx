"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function SiteEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const prog = document.getElementById("progress");
    const nav = document.getElementById("nav");
    const mt = document.getElementById("mt");
    const nl = document.getElementById("navlinks");

    nl?.classList.remove("open");

    const onScroll = () => {
      const h = document.documentElement;
      if (prog) {
        const pct =
          (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
        prog.style.width = `${pct}%`;
      }
      nav?.classList.toggle("scrolled", h.scrollTop > 10);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const toggleMenu = () => nl?.classList.toggle("open");
    mt?.addEventListener("click", toggleMenu);
    const closeMenu = () => nl?.classList.remove("open");
    nl?.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", closeMenu);
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => {
      el.classList.remove("in");
      io.observe(el);
    });

    const primaryButtons = document.querySelectorAll(".btn-primary");
    const btnHandlers: Array<{
      btn: HTMLElement;
      onMove: (e: MouseEvent) => void;
      onLeave: () => void;
    }> = [];

    if (!window.matchMedia("(pointer:coarse)").matches) {
      primaryButtons.forEach((b) => {
        const btn = b as HTMLElement;
        const onMove = (e: MouseEvent) => {
          const r = btn.getBoundingClientRect();
          btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.14}px,${(e.clientY - r.top - r.height / 2) * 0.22}px)`;
        };
        const onLeave = () => {
          btn.style.transform = "";
        };
        btn.addEventListener("mousemove", onMove);
        btn.addEventListener("mouseleave", onLeave);
        btnHandlers.push({ btn, onMove, onLeave });
      });
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      mt?.removeEventListener("click", toggleMenu);
      nl?.querySelectorAll("a").forEach((a) => {
        a.removeEventListener("click", closeMenu);
      });
      io.disconnect();
      btnHandlers.forEach(({ btn, onMove, onLeave }) => {
        btn.removeEventListener("mousemove", onMove);
        btn.removeEventListener("mouseleave", onLeave);
      });
    };
  }, [pathname]);

  return null;
}
