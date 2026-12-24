export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3">
            {/* Swap with <img src="/logo.png" alt="HTUN Engineering Pte. Ltd." className="h-10 w-auto object-contain" /> once cropped */}
            <svg
              viewBox="0 0 120 40"
              width="108"
              height="36"
              style={{ height: "36px", width: "108px" }}
              className="h-9 w-[108px] max-h-9 shrink-0"
              aria-label="HTUN Engineering Logo"
              role="img"
            >
              <path
                d="M6 34 C 34 40, 88 34, 114 10"
                fill="none"
                stroke="#f97316"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <text
                x="8"
                y="26"
                fill="#0f2b66"
                fontSize="22"
                fontWeight="800"
                fontStyle="italic"
              >
                HTUN
              </text>
            </svg>

            <div className="leading-tight">
              <div className="font-bold text-sm sm:text-base text-[#0f2b66]">
                HTUN Engineering
              </div>
              <div className="text-[10px] sm:text-[11px] font-medium text-slate-600">
                Hybrid Technology & Unified Networks
              </div>
              <div className="text-[10px] font-medium text-slate-400">
                Pte. Ltd. • Singapore
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#services" className="hover:text-[#0f2b66] transition">
              Services
            </a>
            <a href="#platforms" className="hover:text-[#0f2b66] transition">
              Platforms
            </a>
            <a href="#contact" className="hover:text-[#0f2b66] transition">
              Contact
            </a>
          </nav>

          <a
            href="#contact"
            className="bg-[#f97316] hover:bg-[#ea580c] text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
          >
            Request Quote
          </a>
        </div>
      </header>
      <main className="flex-1">
        <section className="bg-[#0b1f4d] text-white py-20 sm:py-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 text-orange-400 font-semibold text-xs sm:text-sm uppercase tracking-wider mb-4">
                <span className="w-2 h-2 rounded-full bg-orange-400" />
                Singapore • Automation, Control & Servicing
              </p>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight mb-6">
                HTUN Engineering Pte. Ltd.
              </h1>
              <p className="text-slate-200 text-lg leading-relaxed mb-8">
                Reliable PLC & HMI engineering, electrical control panels,
                motion/drive integration, and on-site machinery servicing for
                manufacturing lines, packaging systems, and automated equipment.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold px-6 py-3 rounded-lg transition"
                >
                  Schedule Servicing
                </a>
                <a
                  href="#services"
                  className="border border-slate-500 hover:border-white text-white font-medium px-6 py-3 rounded-lg transition"
                >
                  View Capabilities
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0f2b66] mb-3">
                Core Engineering Services
              </h2>
              <p className="text-slate-600">
                Practical field diagnostics, clean control architecture, and
                dependable backup/recovery support to minimize downtime.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-lg text-[#0f2b66] mb-2">
                  PLC & HMI Engineering
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Logic programming, HMI screen updates, commissioning, backup
                  restoration, fault recovery, and data logging.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-lg text-[#0f2b66] mb-2">
                  Control Panels & Wiring
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Panel layouts, schematic documentation, cabinet modifications,
                  safety/IO checks, and servo/VFD integration.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-lg text-[#0f2b66] mb-2">
                  Machine Servicing & Retrofits
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Breakdown troubleshooting, sensor & actuator replacement,
                  preventive maintenance, and legacy upgrades.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="platforms" className="py-16 bg-white border-y border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0f2b66] mb-6">
              Supported Hardware & Protocols
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <div className="font-semibold text-[#0f2b66] mb-1">
                  PLC & HMI
                </div>
                <p className="text-slate-600">
                  Mitsubishi (FX / iQ-F / GOT), Siemens, Omron, Schneider
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <div className="font-semibold text-[#0f2b66] mb-1">
                  Motion & Drives
                </div>
                <p className="text-slate-600">
                  Servo drives, VFDs, BLDC/stepper controllers, actuators
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <div className="font-semibold text-[#0f2b66] mb-1">
                  Industrial Networks
                </div>
                <p className="text-slate-600">
                  Modbus RTU/TCP, PROFINET, AS-i, IO-Link, SLMP, OPC UA
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <div className="font-semibold text-[#0f2b66] mb-1">
                  Monitoring & Edge
                </div>
                <p className="text-slate-600">
                  Node-RED dashboards, VPN diagnostics, ESP32 controllers
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0f2b66] mb-4">
                Contact HTUN Engineering Pte. Ltd.
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Reach out for urgent breakdown support, PLC/HMI backups,
                retrofits, or recurring servicing inquiries in Singapore.
              </p>
              <div className="space-y-2.5 text-sm text-slate-700">
                <p>
                  <strong className="text-slate-900">Company:</strong> HTUN
                  Engineering Pte. Ltd.
                </p>
                <p>
                  <strong className="text-slate-900">Email:</strong>{" "}
                  contact@htunengineering.sg
                </p>
                <p>
                  <strong className="text-slate-900">Location:</strong> Singapore
                </p>
              </div>
            </div>

            <form
              action="https://api.web3forms.com/submit"
              method="POST"
              className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4"
            >
              <input
                type="hidden"
                name="access_key"
                value="YOUR_WEB3FORMS_ACCESS_KEY"
              />
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Name / Company
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your name or company"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f2b66]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="name@company.com"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f2b66]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Inquiry Details
                </label>
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder="Machine model, PLC/HMI, issue, or project scope..."
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f2b66]"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#0f2b66] hover:bg-[#0b1f4d] text-white font-semibold py-2.5 rounded-lg text-sm transition"
              >
                Send Inquiry
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-[#0b1f4d] text-slate-300 text-sm py-7">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>
            © {new Date().getFullYear()} HTUN Engineering Pte. Ltd. All
            rights reserved.
          </p>
          <p className="text-slate-400">Industrial Automation • Singapore</p>
        </div>
      </footer>
    </div>
  );
}
