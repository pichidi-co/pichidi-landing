// src/components/layout/footer/FooterColumn.tsx
import { FooterColumn as FooterColumnType } from "@/components/types/footer";
import Link from "next/link";

interface FooterColumnProps {
  column: FooterColumnType;
}

export function FooterColumn({ column }: FooterColumnProps) {
  return (
    <div>
      <h3 className="mb-4 text-lg font-bold text-white relative inline-block md:inline">
        {column.title}
        <span className="absolute -bottom-1 right-0 w-8 h-0.5 bg-white/40 rounded-full" />
      </h3>
      <ul className="space-y-2.5 mt-4">
        {column.links.map((link, index) => (
          <li key={index}>
            <Link
              href={link.href}
              className="text-sm text-white/75 transition-all duration-200 hover:text-white hover:pr-1 block"
            >
              {link.text}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}