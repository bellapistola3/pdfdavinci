export default function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="mt-3 space-y-3">
      {items.map((item) => (
        <details key={item.q} className="faq-item surface-card p-4">
          <summary className="cursor-pointer font-bold text-slate-900">{item.q}</summary>
          <p className="mt-2 leading-relaxed text-slate-700">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
