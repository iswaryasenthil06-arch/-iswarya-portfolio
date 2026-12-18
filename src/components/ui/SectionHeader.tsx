import React from "react";

interface SectionHeaderProps {
  index: string;
  label: string;
  headingLead: string;
  headingAccent: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  index,
  label,
  headingLead,
  headingAccent,
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const alignCls = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col ${alignCls} ${className}`}>
      <div className="section-tag rv" style={{ "--i": 0 } as React.CSSProperties}>
        <span>{index}</span>
        <span aria-hidden="true">—</span>
        <span>{label}</span>
      </div>
      <h2 className="section-heading rv-mask" style={{ "--i": 1 } as React.CSSProperties}>
        <span>
          {headingLead}{" "}
          <em className="serif-accent">{headingAccent}</em>
        </span>
      </h2>
    </div>
  );
}
