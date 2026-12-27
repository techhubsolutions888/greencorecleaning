// Question-and-answer list shared by the homepage FAQ and the suburb pages.
// Native <details> gives a keyboard- and screen-reader-friendly accordion with
// no JavaScript, and the answers stay in the HTML for search engines even when
// collapsed.
export function FaqAccordion({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="border-t border-primary/10">
      {items.map((item) => (
        <details key={item.question} className="faq-item group border-b border-primary/10">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
            <h3 className="text-lg font-bold leading-snug transition-colors group-hover:text-action sm:text-xl">
              {item.question}
            </h3>
            <span
              aria-hidden="true"
              className="grid size-9 shrink-0 place-items-center rounded-full border border-primary/15 text-primary transition-[transform,background-color,color,border-color] duration-300 group-open:rotate-45 group-open:border-action group-open:bg-action group-open:text-white"
            >
              <svg
                viewBox="0 0 20 20"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M10 4v12M4 10h12" />
              </svg>
            </span>
          </summary>
          <p className="max-w-[62ch] pb-7 leading-[1.7] sm:pr-14">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
