export type IconType =
  | "paint"
  | "water"
  | "concrete"
  | "wash"
  | "layers"
  | "epoxy"
  | "home"
  | "building"
  | "flag"
  | "award";

type ServiceIconProps = { type: IconType };

export function ServiceIcon({ type }: ServiceIconProps) {
  const props = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (type) {
    case "paint":
      return (
        <svg {...props}>
          <path d="m14.622 17.897-10.68-2.913" />
          <path d="M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z" />
          <path d="M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15" />
        </svg>
      );
    case "water":
      return (
        <svg {...props}>
          <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
        </svg>
      );
    case "concrete":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="1" />
          <path d="M3 9h18M3 15h18M9 3v6M15 9v6M9 15v6" />
        </svg>
      );
    case "wash":
      return (
        <svg {...props}>
          <path d="M9 3h6v4H9z" />
          <path d="M11 7v4h2V7" />
          <path d="M3 18a5 5 0 0 1 10 0v3H3z" />
          <path d="M15 12a2 2 0 0 1 4 0v3" />
          <circle cx="6" cy="14" r="1" fill="currentColor" />
          <circle cx="9" cy="16" r="1" fill="currentColor" />
        </svg>
      );
    case "layers":
      return (
        <svg {...props}>
          <path d="M12 2 2 7l10 5 10-5-10-5Z" />
          <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
        </svg>
      );
    case "epoxy":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="14" height="6" rx="1" />
          <path d="M17 6h4M19 6v3M14 11v3a2 2 0 0 1-2 2H6a2 2 0 0 0-2 2v4" />
        </svg>
      );
    case "home":
      return (
        <svg {...props}>
          <path d="m3 12 9-9 9 9" />
          <path d="M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10" />
          <path d="M9 21v-6h6v6" />
        </svg>
      );
    case "building":
      return (
        <svg {...props}>
          <rect x="4" y="2" width="16" height="20" rx="2" />
          <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
        </svg>
      );
    case "flag":
      return (
        <svg {...props}>
          <path d="M4 22V4a2 2 0 0 1 2-2h7l-1 5h6l-2 6h-7v9" />
        </svg>
      );
    case "award":
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
    default:
      return null;
  }
}
