import {
  Clock,
  Globe,
  MapPin,
  Menu,
  Phone,
  Star,
  Utensils,
  X,
} from "lucide-react";
import { useState } from "react";

const menuItems = [
  {
    name: "Special Thali",
    desc: "Roti, Dal, Sabzi, Rice, Curd",
    price: "₹220",
  },
  { name: "Paneer Butter Masala", desc: "Fresh and creamy", price: "₹180" },
  { name: "Tandoori Paratha", desc: "Served with butter", price: "₹60" },
  { name: "Dal Makhani", desc: "Slow cooked on low flame", price: "₹150" },
  { name: "Mix Veg", desc: "Seasonal vegetables", price: "₹140" },
  { name: "Lassi", desc: "Fresh sweet or salted", price: "₹50" },
];

const galleryImages = [
  {
    url: "/assets/uploads/Screenshot_2026-03-23-05-30-17-78_3d9111e2d3171bf4882369f490c087b4-1.jpg",
    alt: "Shri Kanth Hotel Entrance",
  },
  {
    url: "/assets/uploads/IMG_20260323_053311-1.jpg",
    alt: "Restaurant Interior",
  },
  {
    url: "/assets/uploads/IMG_20260323_053256-2.jpg",
    alt: "Dosa",
  },
  {
    url: "/assets/uploads/IMG_20260323_053327-3.jpg",
    alt: "Hotel Building",
  },
  {
    url: "/assets/uploads/IMG_20260323_053351-4.jpg",
    alt: "Menu Cover",
  },
  {
    url: "/assets/uploads/IMG_20260323_053427-5.jpg",
    alt: "Drinks Menu",
  },
  {
    url: "/assets/uploads/IMG_20260323_053407-6.jpg",
    alt: "Food Menu",
  },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <div className="font-poppins bg-background text-foreground">
      {/* Navbar */}
      <nav
        className="fixed w-full z-50 bg-white shadow-md"
        data-ocid="nav.panel"
      >
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-2xl font-bold">
            <span className="text-brand-orange">Shri Kanth</span>{" "}
            <span className="text-gray-700">Hotel</span>
          </h1>

          {/* Desktop nav */}
          <div className="hidden md:flex space-x-6 font-medium text-gray-700">
            {["home", "menu", "gallery", "contact"].map((id) => (
              <button
                type="button"
                key={id}
                onClick={() => scrollTo(id)}
                className="hover:text-brand-orange transition-colors capitalize"
                data-ocid={`nav.${id}.link`}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            ))}
          </div>

          <a
            href="tel:07404488858"
            className="bg-brand-orange hover:bg-brand-orange-dark text-white px-4 py-2 rounded-full flex items-center gap-2 text-sm font-semibold transition-colors"
            data-ocid="nav.call.button"
          >
            <Phone size={16} /> Call Us
          </a>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="md:hidden ml-2 text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-ocid="nav.mobile_menu.toggle"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 pb-4 flex flex-col gap-3">
            {["home", "menu", "gallery", "contact"].map((id) => (
              <button
                type="button"
                key={id}
                onClick={() => scrollTo(id)}
                className="text-left text-gray-700 hover:text-brand-orange font-medium py-1 capitalize"
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center text-center text-white"
        style={{
          background:
            'linear-gradient(rgba(0,0,0,0.62), rgba(0,0,0,0.62)), url("/assets/uploads/Screenshot_2026-03-23-05-30-17-78_3d9111e2d3171bf4882369f490c087b4-1.jpg") center/cover no-repeat',
        }}
        data-ocid="hero.section"
      >
        <div className="px-4 pt-20">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
            Pure & Delicious Food Experience
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            Your Favourite Stop on NH-48, Salhawas
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-white/20 backdrop-blur-md p-4 rounded-xl">
              <p className="text-yellow-400 text-2xl font-bold flex items-center gap-1 justify-center">
                4.7 <Star size={20} fill="currentColor" />
              </p>
              <p className="text-sm text-gray-200">1,302+ Reviews</p>
            </div>
            <div className="bg-white/20 backdrop-blur-md p-4 rounded-xl">
              <p className="text-green-400 text-2xl font-bold">24/7</p>
              <p className="text-sm text-gray-200">Always Open</p>
            </div>
          </div>
        </div>
      </section>

      {/* Info Cards */}
      <section className="py-14 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6 border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <MapPin className="text-brand-orange mx-auto mb-4" size={40} />
            <h3 className="font-bold text-xl mb-2">Location</h3>
            <p className="text-gray-600 text-sm">
              NH-48, Salhawas, Haryana 123401
            </p>
          </div>
          <div className="p-6 border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <Clock className="text-brand-orange mx-auto mb-4" size={40} />
            <h3 className="font-bold text-xl mb-2">Timings</h3>
            <p className="text-gray-600 text-sm">Open 24 Hours (Every Day)</p>
          </div>
          <div className="p-6 border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <Utensils className="text-brand-orange mx-auto mb-4" size={40} />
            <h3 className="font-bold text-xl mb-2">Specialty</h3>
            <p className="text-gray-600 text-sm">
              Fresh Food & Excellent Service
            </p>
          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Our Special Menu
          </h2>
          <div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
            data-ocid="menu.list"
          >
            {menuItems.map((item, i) => (
              <div
                key={item.name}
                className="bg-white p-4 rounded-xl flex justify-between items-center shadow-sm hover:shadow-md transition-shadow"
                data-ocid={`menu.item.${i + 1}`}
              >
                <div>
                  <h4 className="font-bold text-gray-800">{item.name}</h4>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
                <span className="text-brand-orange font-bold text-lg ml-4 shrink-0">
                  {item.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Photo Gallery
          </h2>
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
            data-ocid="gallery.list"
          >
            {galleryImages.map((img, i) => (
              <img
                key={img.url}
                src={img.url}
                alt={img.alt}
                className="rounded-xl h-48 w-full object-cover hover:scale-105 transition-transform duration-300"
                data-ocid={`gallery.item.${i + 1}`}
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="py-16"
        style={{ backgroundColor: "#111827" }}
      >
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 text-white">
          <div>
            <h2 className="text-3xl font-bold mb-8">Contact Us</h2>
            <div className="space-y-5">
              <a
                href="tel:07404488858"
                className="flex items-center gap-3 hover:text-brand-orange transition-colors"
                data-ocid="contact.phone.link"
              >
                <Phone className="text-brand-orange shrink-0" size={20} />
                <span>074044 88858</span>
              </a>
              <a
                href="https://shrikanthhotel.co.in"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-brand-orange transition-colors"
                data-ocid="contact.website.link"
              >
                <Globe className="text-brand-orange shrink-0" size={20} />
                <span>shrikanthhotel.co.in</span>
              </a>
              <div className="flex items-center gap-3">
                <MapPin className="text-brand-orange shrink-0" size={20} />
                <span>NH-48, Salhawas, Haryana 123401</span>
              </div>
            </div>
            <div className="mt-10">
              <a
                href="tel:07404488858"
                className="inline-block bg-brand-orange hover:bg-brand-orange-dark text-white font-bold py-3 px-8 rounded-xl transition-colors"
                data-ocid="contact.call.button"
              >
                Call Now
              </a>
            </div>
          </div>

          <div className="h-64 md:h-auto rounded-xl overflow-hidden grayscale invert min-h-[260px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3511.0!2d76.5!3d28.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d4a1234567890%3A0x0!2sSalhawas%2C+Haryana!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "260px" }}
              allowFullScreen
              loading="lazy"
              title="Shri Kanth Hotel Location"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-500 py-6 text-center border-t border-gray-800">
        <p className="text-sm">
          © {new Date().getFullYear()} Shri Kanth Hotel. All Rights Reserved.
        </p>
        <p className="text-xs mt-1">
          Built with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gray-300 transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </footer>

      {/* Mobile Floating Call Button */}
      <div className="md:hidden fixed bottom-6 right-6 z-50">
        <a
          href="tel:07404488858"
          className="bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl animate-bounce"
          data-ocid="mobile.call.button"
          aria-label="Call Shri Kanth Hotel"
        >
          <Phone size={26} />
        </a>
      </div>
    </div>
  );
}
