import { useState } from "react";

interface DisclosureProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export default function Disclosure({
  title,
  children,
  defaultOpen = false,
}: DisclosureProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const contentId = `disclosure-${title
    .toLowerCase()
    .replace(/\s+/g, "-")}`;

  return (
    <div className="disclosure">
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={contentId}
          onClick={() => setIsOpen((previous) => !previous)}
        >
          <span aria-hidden="true">
            {isOpen ? "▼" : "▶"}
          </span>

          <span>{title}</span>
        </button>
      </h3>

      {isOpen && (
        <div
          id={contentId}
          className="disclosure-content"
        >
          {children}
        </div>
      )}
    </div>
  );
}