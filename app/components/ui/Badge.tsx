interface BadgeProps {
  label: string;
  className?: string;
}

export default function Badge({ label, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-block text-caption font-medium px-3 py-1 rounded-full bg-pink-soft/60 text-purple border border-purple/10 ${className}`}
    >
      {label}
    </span>
  );
}
