interface ShineHeadingProps {
  lead: string;
  shine: string;
  as?: "h1" | "h2";
}

export default function ShineHeading({ lead, shine, as = "h2" }: ShineHeadingProps) {
  const Tag = as;

  return (
    <Tag className="cloth-title">
      <span className="cloth-title-lead">{lead} </span>
      <span className="cloth-heading-shine">{shine}</span>
    </Tag>
  );
}
