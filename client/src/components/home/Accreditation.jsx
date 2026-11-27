export default function Accreditation() {
  const accreditations = [
    {
      image: "/images/accreditation/nascom.jpg",
      label: "NASSCOM",
      title: "NASSCOM",
      subtitle: "Member Organisation",
    },
    {
      image: "/images/accreditation/iso.png",
      label: "ISO 9001:2015",
      title: "ISO 9001:2015",
      subtitle: "Quality Certified",
    },
    {
      image: "/images/accreditation/GooglePartner.png",
      label: "Google Partner",
      title: "Google Partner",
      subtitle: "Cloud Education",
    },
    {
      image: "/images/accreditation/aws.png",
      label: "AWS Training",
      title: "AWS Training",
      subtitle: "Authorized Partner",
    },
    {
      image: "/images/accreditation/microsoftlearn.png",
      label: "Microsoft Learn",
      title: "Microsoft Learn",
      subtitle: "Authorized Partner",
    },
  ];

  return (
    <section
      className="bg-white px-[5%] py-10"
      role="complementary"
      aria-label="Accreditations and certifications"
    >
      {/* HEADING */}
      <p className="mb-8 text-center text-[11px] font-bold uppercase tracking-[1.5px] text-slate-500">
        Accreditation &amp; Recognition
      </p>

      {/* LOGOS */}
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-12 gap-y-8 md:gap-x-16 lg:gap-x-20">
        {accreditations.map((item) => (
          <div
            key={item.title}
            className="group flex min-w-[130px] flex-col items-center justify-center text-center"
          >
            {/* IMAGE */}
            <div className="flex h-[65px] items-center justify-center">
              <img
                src={item.image}
                alt={item.label}
                className="max-h-[55px] max-w-[130px] object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* TITLE */}
            <p className="mt-3 text-sm font-semibold text-slate-800">
              {item.title}
            </p>

            {/* SUBTITLE */}
            <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.7px] text-slate-400">
              {item.subtitle}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}