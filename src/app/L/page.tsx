export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1d5c] py-10 px-4">

      {/* MOBILE/DESKTOP CONTAINER */}
      <div className="max-w-[420px] lg:max-w-[1200px] mx-auto bg-[#f5f5f5] overflow-hidden shadow-2xl rounded-[24px]">

        {/* HEADER */}
        <header className="bg-white py-6 flex justify-center">
          <img
            src="/Images/LOGO.png"
            alt="Excel Property Solutions"
            className="h-10 object-contain"
          />
        </header>

        {/* HERO */}
        <section className="lg:grid lg:grid-cols-2">

          {/* HERO CARD */}
          <div className="order-2 lg:order-1 p-8 lg:p-16 flex items-center">

            <div>

              <h1 className="text-[#0d1d5c] text-[42px] lg:text-[64px] leading-[1.05] font-bold mb-6">
                Nobody looks
                forward to
                property reports
              </h1>

              <p className="text-[#23366d] text-base leading-8 mb-8">
                Property reports still need to be completed,
                but they don't need to be completed by you.
                Whether it's a PCR, routine inspection or
                final inspection, we'll take the next property
                report off your hands so you can stay focused
                on managing your portfolio.
              </p>

              <button className="w-full lg:w-auto bg-[#0d1d5c] text-white px-10 py-4 rounded-xl font-semibold text-lg">
                Get your free property report
              </button>

            </div>

          </div>

          {/* HERO IMAGE */}
          <div className="order-1 lg:order-2">
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2000"
              alt=""
              className="w-full h-[260px] lg:h-full object-cover"
            />
          </div>

        </section>

        {/* FEATURES */}
        <section className="px-8 py-16 lg:px-16 lg:py-24">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* LEFT */}
            <div>

              <h2 className="text-[#0d1d5c] text-[42px] lg:text-[58px] leading-[1.05] font-bold mb-8">
                Everything you
                need without
                attending the
                property
              </h2>

              <p className="text-[#23366d] text-lg leading-8 mb-10">
                Whether it's a single report or an entire
                portfolio, receive the information you need
                without spending time away from the office.
                Reports are delivered completed and ready
                to use, helping you stay informed without
                attending the property yourself.
              </p>

              <div className="space-y-5">

                <div className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#0d1d5c]" />
                  <span className="text-[#0d1d5c]">
                    Reports delivered ready to use
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#0d1d5c]" />
                  <span className="text-[#0d1d5c]">
                    Unbiased third-party reporting
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#0d1d5c]" />
                  <span className="text-[#0d1d5c]">
                    Stay on top of the office
                  </span>
                </div>

              </div>

            </div>

            {/* RIGHT */}
            <div className="space-y-16">

              <div>
                <div className="text-[#9fb1d9] text-5xl mb-3">→</div>

                <h3 className="text-[#0d1d5c] text-3xl font-bold mb-3">
                  Ready to use
                </h3>

                <p className="text-[#23366d] text-lg">
                  Delivered completed in your software.
                </p>
              </div>

              <div>
                <div className="text-[#9fb1d9] text-5xl mb-3">→</div>

                <h3 className="text-[#0d1d5c] text-3xl font-bold mb-3">
                  Fast turnaround
                </h3>

                <p className="text-[#23366d] text-lg">
                  Delivered within 1–2 business days.
                </p>
              </div>

              <div>
                <div className="text-[#9fb1d9] text-5xl mb-3">→</div>

                <h3 className="text-[#0d1d5c] text-3xl font-bold mb-3">
                  Reports you can rely on
                </h3>

                <p className="text-[#23366d] text-lg">
                  Receive accurate, detailed reports
                  completed and ready to use.
                </p>
              </div>

            </div>

          </div>

        </section>

        {/* CTA */}
        <section className="px-8 pb-16 lg:px-16 lg:pb-24">

          <div className="bg-white rounded-[24px] shadow-lg p-8 lg:p-16 text-center">

            <h2 className="text-[#0d1d5c] text-[42px] lg:text-[58px] leading-[1.05] font-bold mb-6">
              Try property reports
              completed for you
            </h2>

            <p className="text-[#23366d] text-lg leading-8 max-w-[700px] mx-auto mb-8">
              See how property reports completed for you
              can free up your time with a complimentary
              property report on one of your properties.
            </p>

            <button className="bg-[#0d1d5c] text-white px-12 py-4 rounded-xl font-semibold text-lg">
              Get your free property report
            </button>

            <p className="mt-5 text-[#23366d] text-sm">
              No contracts. Cancel anytime. No risk.
            </p>

          </div>

        </section>

        {/* FOOTER */}
        <footer className="bg-[#0d1d5c] px-8 py-16">

          <div className="flex justify-center mb-8">
            <img
              src="/Images/LOGO.png"
              alt="Excel"
              className="h-12 brightness-0 invert"
            />
          </div>

          <div className="text-center text-white space-y-4">

            <p className="font-semibold text-xl">
              Head Office (Perth)
            </p>

            <p>
              Serving Melbourne, Perth & Nationwide
            </p>

            <p>
              1300 774 334
            </p>

            <p>
              bookings.perth@excelpropertysolutions.com.au
            </p>

            <p className="pt-6 text-white/60 text-sm">
              © 2026 Excel Property Solutions. All rights reserved.
            </p>

          </div>

        </footer>

      </div>

    </main>
  );
}