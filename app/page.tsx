const services = [
  {
    title: "PLC & HMI Engineering",
    description:
      "Logic programming, HMI screen updates, commissioning, backup restoration, fault recovery, and data logging.",
    image: "/media/plc-hmi-liquid-filling.jpg",
    alt: "Siemens SIMATIC HMI screen for automated liquid filling machine",
  },
  {
    title: "Control Panels & Wiring",
    description:
      "Panel layouts, schematic documentation, cabinet modifications, safety/IO checks, and servo/VFD integration.",
    image: "/media/control-panel-cabinet.jpg",
    alt: "Electrical control panel cabinet with PLC racks, power meter, and wiring",
  },
  {
    title: "Machine Servicing & Retrofits",
    description:
      "Breakdown troubleshooting, sensor & actuator replacement, preventive maintenance, and legacy upgrades.",
    image: "/media/machine-filling-gantry.jpg",
    alt: "Automated industrial drum filling gantry and actuator assembly",
  },
];

const projectPhotos = [
  {
    src: "/media/hmi-tia-portal.jpg",
    alt: "Siemens SIMATIC HMI industrial PC running TIA Portal runtime",
    caption: "SIMATIC HMI & TIA Portal Workstation",
  },
  {
    src: "/media/power-meter-panel.jpg",
    alt: "Panel door with Eaton MCCB, earth leakage relay, and Siemens SENTRON power meter",
    caption: "Incoming MCCB, ELR & Power Meter Panel",
  },
  {
    src: "/media/servo-drive-panel.jpg",
    alt: "Multi-axis servo drive cabinet with clean cable routing",
    caption: "Multi-Axis Servo Drive Cabinet",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 min-h-[76px] py-2 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3 min-w-0">
            <img
              src="/logo.png"
              alt="HTUN Engineering Pte. Ltd."
              className="h-11 sm:h-12 w-auto object-contain shrink-0"
            />
            <span className="hidden sm:block h-9 w-px bg-slate-200 shrink-0" />
            <div className="hidden sm:block leading-tight min-w-0">
              <h1 className="font-bold text-sm sm:text-base text-[#0f2b66] truncate">
                HTUN Engineering Pte. Ltd.
              </h1>
              <p className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-semibold text-orange-500 uppercase tracking-wide mt-0.5 truncate">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
                Singapore • Automation, Control & Servicing
              </p>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 shrink-0">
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
            className="bg-[#f97316] hover:bg-[#ea580c] text-white text-sm font-semibold px-4 py-2 rounded-lg transition shrink-0"
          >
            Request Quote
          </a>
        </div>
      </header>
      <main className="flex-1">
        <section id="services" className="pt-10 pb-16 sm:pt-12 sm:pb-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 pb-8 border-b border-slate-200">
              <div className="max-w-2xl">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0f2b66] mb-3">
                  Core Engineering Services
                </h2>
                <p className="text-slate-600 leading-relaxed">
                  Reliable PLC & HMI engineering, electrical control panels,
                  motion/drive integration, and on-site machinery servicing for
                  manufacturing lines, packaging systems, and automated equipment.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href="#contact"
                  className="bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition"
                >
                  Schedule Servicing
                </a>
                <a
                  href="#platforms"
                  className="border border-slate-300 hover:border-[#0f2b66] text-[#0f2b66] font-medium px-5 py-2.5 rounded-lg text-sm transition"
                >
                  View Platforms
                </a>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col"
                >
                  <h3 className="font-bold text-lg text-[#0f2b66] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <div className="mt-auto rounded-lg overflow-hidden border border-slate-100 bg-slate-100">
                    <img
                      src={service.image}
                      alt={service.alt}
                      className="w-full aspect-[4/3] object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-slate-200">
              <div className="flex items-baseline justify-between gap-4 mb-5">
                <h3 className="text-lg sm:text-xl font-bold text-[#0f2b66]">
                  Recent Field Work
                </h3>
                <span className="text-xs font-medium text-slate-500">
                  Selected project photos
                </span>
              </div>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                {projectPhotos.map((photo) => (
                  <figure
                    key={photo.src}
                    className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full aspect-[4/3] object-cover bg-slate-100"
                    />
                    <figcaption className="px-4 py-2.5 text-xs font-medium text-slate-600">
                      {photo.caption}
                    </figcaption>
                  </figure>
                ))}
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
