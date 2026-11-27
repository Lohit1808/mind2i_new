export default function PressBar() {
  const media = [
    "Economic Times",
    "YourStory",
    "Inc42",
    "StartupIndia",
    "Deccan Herald",
  ];

  return (
    <section
      aria-label="Media mentions"
      className="border-b border-slate-200 bg-white px-[5%] py-5"
    >
      <p className="mb-4 text-center text-[11px] font-bold uppercase tracking-[1.5px] text-slate-500">
        As seen in
      </p>

      <div className="flex flex-wrap items-center justify-center gap-8">
        {media.map((item) => (
          <div
            key={item}
            className="rounded-md border border-slate-200 px-4 py-1.5 text-[13px] font-extrabold tracking-[0.3px] text-slate-300"
          >
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}