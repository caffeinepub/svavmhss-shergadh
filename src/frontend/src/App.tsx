import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useGetAllNotices,
  useGetAllTeachers,
  useSubmitContactMessage,
} from "./hooks/useQueries";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SchoolWebsite />
      <Toaster richColors position="top-right" />
    </QueryClientProvider>
  );
}

const NAV_LINKS = [
  { label: "होम", href: "#home" },
  { label: "हमारे बारे में", href: "#about" },
  { label: "सुविधाएं", href: "#facilities" },
  { label: "शिक्षक", href: "#teachers" },
  { label: "नोटिस बोर्ड", href: "#notices" },
  { label: "संपर्क", href: "#contact" },
];

const FACILITIES = [
  { icon: "📚", name: "पुस्तकालय", desc: "5000+ पुस्तकों का विशाल संग्रह" },
  { icon: "🖥️", name: "कंप्यूटर लैब", desc: "आधुनिक कंप्यूटर और इंटरनेट सुविधा" },
  { icon: "⚽", name: "खेल मैदान", desc: "विशाल खेल मैदान और क्रीड़ा सुविधाएं" },
  {
    icon: "🔬",
    name: "विज्ञान प्रयोगशाला",
    desc: "पूर्ण सुसज्जित भौतिकी, रसायन व जीव विज्ञान लैब",
  },
  { icon: "🎨", name: "कला केंद्र", desc: "चित्रकला, संगीत और सांस्कृतिक गतिविधियां" },
  {
    icon: "🚌",
    name: "परिवहन सुविधा",
    desc: "सभी क्षेत्रों के लिए सुरक्षित वाहन सुविधा",
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  परीक्षा: "bg-red-100 text-red-700",
  प्रवेश: "bg-green-100 text-green-700",
  कार्यक्रम: "bg-purple-100 text-purple-700",
  खेल: "bg-blue-100 text-blue-700",
  अध्ययन: "bg-yellow-100 text-yellow-700",
};

function getInitials(name: string) {
  const parts = name.split(" ");
  return parts
    .slice(-2)
    .map((p) => p[0])
    .join("");
}

const AVATAR_COLORS = [
  "bg-blue-700",
  "bg-emerald-700",
  "bg-purple-700",
  "bg-rose-700",
  "bg-amber-700",
  "bg-teal-700",
];

function SchoolWebsite() {
  const [activeNav, setActiveNav] = useState("#home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const { data: notices, isLoading: noticesLoading } = useGetAllNotices();
  const { data: teachers, isLoading: teachersLoading } = useGetAllTeachers();
  const { mutateAsync: submitContact, isPending: submitting } =
    useSubmitContactMessage();

  const handleNavClick = (href: string) => {
    setActiveNav(href);
    setMobileMenuOpen(false);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await submitContact(contactForm);
      toast.success("संदेश सफलतापूर्वक भेजा गया! हम जल्द संपर्क करेंगे।");
      setContactForm({ name: "", email: "", message: "" });
    } catch {
      toast.error("संदेश भेजने में त्रुटि हुई। कृपया पुनः प्रयास करें।");
    }
  };

  const formatDate = (ts: bigint) => {
    const ms = Number(ts) / 1_000_000;
    return new Date(ms).toLocaleDateString("hi-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-background font-devanagari">
      {/* ===== HEADER ===== */}
      <header className="bg-cream border-b border-border sticky top-0 z-50 shadow-xs">
        <div className="container mx-auto px-4 py-3 flex items-center gap-4">
          <img
            src="/assets/generated/school-emblem-transparent.dim_200x200.png"
            alt="विद्यालय प्रतीक"
            className="w-14 h-14 md:w-16 md:h-16 object-contain flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <h1 className="text-lg md:text-2xl font-bold text-navy leading-tight hindi truncate">
              स्वामी विवेकानंद आदर्श विद्या मंदिर
            </h1>
            <p className="text-xs md:text-sm text-muted-foreground">
              Swami Vivekanand Adarsh Vidya Mandir, Higher Secondary School,
              Shergarh
            </p>
          </div>
          <Button
            data-ocid="header.primary_button"
            className="bg-saffron hover:bg-saffron/90 text-white font-bold px-4 py-2 text-sm md:text-base flex-shrink-0 hidden sm:flex"
            onClick={() => {
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" });
              handleNavClick("#contact");
            }}
          >
            प्रवेश लें
          </Button>
          <button
            type="button"
            className="md:hidden p-2 rounded-md text-navy"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="मेनू"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* ===== NAVIGATION ===== */}
      <nav
        className="bg-primary sticky top-[73px] md:top-[81px] z-40 shadow-sm"
        id="home"
      >
        <div className="container mx-auto px-4">
          <div className="hidden md:flex items-center gap-1 py-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid="nav.link"
                onClick={() => handleNavClick(link.href)}
                className={`nav-link hindi text-base ${
                  activeNav === link.href ? "active" : ""
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
          {mobileMenuOpen && (
            <div className="md:hidden py-2 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`nav-link hindi text-base block ${
                    activeNav === link.href ? "active" : ""
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <Button
                data-ocid="mobile_nav.primary_button"
                className="bg-saffron hover:bg-saffron/90 text-white font-bold mt-2 w-full"
                onClick={() => {
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                  setMobileMenuOpen(false);
                }}
              >
                प्रवेश लें
              </Button>
            </div>
          )}
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section
        className="relative min-h-[480px] md:min-h-[520px] flex items-center overflow-hidden"
        style={{
          backgroundImage:
            "url('/assets/generated/school-building.dim_1200x500.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/70 to-transparent" />
        <div className="relative container mx-auto px-4 py-12 md:py-16">
          <motion.div
            className="max-w-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-saffron font-semibold text-sm mb-2 hindi">
              🕉️ स्वागत है
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-4 hindi">
              ज्ञान, संस्कार
              <br />
              और उत्कृष्टता
              <br />
              का केंद्र
            </h2>
            <p className="text-white/80 text-base md:text-lg mb-8 hindi">
              स्वामी विवेकानंद आदर्श विद्या मंदिर में आपका स्वागत है
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                data-ocid="hero.primary_button"
                className="bg-saffron hover:bg-saffron/90 text-white font-bold px-6 py-3 text-base hindi"
                onClick={() => {
                  document
                    .getElementById("about")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                अधिक जानें
              </Button>
              <Button
                data-ocid="hero.secondary_button"
                variant="outline"
                className="border-white text-white hover:bg-white/10 font-bold px-6 py-3 text-base hindi bg-transparent"
                onClick={() => {
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                संपर्क करें
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== ABOUT + NOTICES ===== */}
      <section id="about" className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <div className="ornament-divider">
              <span className="text-saffron text-2xl">✦</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Left: About */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <img
                  src="/assets/generated/school-emblem-transparent.dim_200x200.png"
                  alt="स्वामी विवेकानंद"
                  className="w-16 h-16 object-contain rounded-full bg-cream border-2 border-saffron p-1"
                />
                <h2 className="section-heading">संस्थान के बारे में</h2>
              </div>

              <div className="bg-card rounded-xl p-6 shadow-card border border-border mb-6">
                <p className="text-foreground/80 leading-relaxed hindi text-sm md:text-base mb-4">
                  स्वामी विवेकानंद आदर्श विद्या मंदिर उच्च माध्यमिक विद्यालय, शेरगढ़ की
                  स्थापना ज्ञान, संस्कार और नैतिक मूल्यों के साथ शिक्षा प्रदान करने के उद्देश्य
                  से की गई थी। हम राजस्थान माध्यमिक शिक्षा बोर्ड से संबद्ध हैं और कक्षा 1 से
                  12 तक की शिक्षा प्रदान करते हैं।
                </p>
                <p className="text-foreground/80 leading-relaxed hindi text-sm md:text-base">
                  हमारे विद्यालय में अनुभवी शिक्षक, आधुनिक शिक्षण विधियां और विद्यार्थियों के
                  सर्वांगीण विकास के लिए विविध पाठ्येतर गतिविधियां उपलब्ध हैं।
                </p>
              </div>

              <div className="bg-card rounded-xl p-6 shadow-card border border-border">
                <h3 className="text-lg font-bold text-navy hindi mb-4">
                  विजन &amp; मिशन
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="text-saffron text-xl mt-0.5">🎯</span>
                    <div>
                      <p className="font-semibold text-navy hindi text-sm">
                        हमारा विजन
                      </p>
                      <p className="text-foreground/75 hindi text-sm">
                        प्रत्येक विद्यार्थी को ज्ञान, संस्कार और आत्मविश्वास से परिपूर्ण
                        बनाना।
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-saffron text-xl mt-0.5">📖</span>
                    <div>
                      <p className="font-semibold text-navy hindi text-sm">
                        हमारा मिशन
                      </p>
                      <p className="text-foreground/75 hindi text-sm">
                        गुणवत्तापूर्ण शिक्षा के माध्यम से राष्ट्र निर्माण में योगदान देना।
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-saffron text-xl mt-0.5">⭐</span>
                    <div>
                      <p className="font-semibold text-navy hindi text-sm">
                        हमारे मूल्य
                      </p>
                      <p className="text-foreground/75 hindi text-sm">
                        अनुशासन, समर्पण, ईमानदारी और सेवाभाव।
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: Notices */}
            <motion.div
              id="notices"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-heading mb-6">घोषणाएं &amp; समाचार</h2>
              <div className="bg-card rounded-xl shadow-card border border-border overflow-hidden">
                {noticesLoading ? (
                  <div
                    className="p-4 space-y-3"
                    data-ocid="notices.loading_state"
                  >
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Skeleton key={i} className="h-16 w-full rounded-lg" />
                    ))}
                  </div>
                ) : (
                  <div>
                    <div className="bg-primary px-4 py-3 flex items-center gap-2">
                      <span className="text-saffron">📢</span>
                      <span className="text-white font-semibold hindi text-sm">
                        नवीनतम सूचनाएं
                      </span>
                    </div>
                    <div className="divide-y divide-border">
                      {(notices ?? []).slice(0, 5).map((notice, i) => (
                        <div
                          key={notice.title}
                          className="p-4 hover:bg-background/60 transition-colors"
                          data-ocid={`notices.item.${i + 1}`}
                        >
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <p className="font-semibold text-navy hindi text-sm leading-tight">
                              {notice.title}
                            </p>
                            <span
                              className={`text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0 hindi ${
                                CATEGORY_COLORS[notice.category] ??
                                "bg-gray-100 text-gray-700"
                              }`}
                            >
                              {notice.category}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground hindi line-clamp-2">
                            {notice.content}
                          </p>
                          <p className="text-xs text-saffron mt-1">
                            {formatDate(notice.date)}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 border-t border-border text-center">
                      <button
                        type="button"
                        className="text-sm text-saffron font-semibold hover:underline hindi"
                      >
                        सभी सूचनाएं देखें →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== FACILITIES ===== */}
      <section
        id="facilities"
        className="py-12 md:py-16 bg-primary/5 border-y border-border"
      >
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-saffron font-semibold text-sm mb-1 hindi">
              हमारी अवसंरचना
            </p>
            <h2 className="section-heading">हमारी सुविधाएं</h2>
            <div className="ornament-divider mt-3">
              <span className="text-saffron text-lg">✦</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {FACILITIES.map((facility, i) => (
              <motion.div
                key={facility.name}
                data-ocid={`facilities.item.${i + 1}`}
                className="bg-card rounded-xl p-5 md:p-6 text-center shadow-card border border-border hover:border-saffron/40 hover:shadow-md transition-all group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform inline-block">
                  {facility.icon}
                </div>
                <h3 className="font-bold text-navy hindi text-sm md:text-base mb-1">
                  {facility.name}
                </h3>
                <p className="text-xs text-muted-foreground hindi">
                  {facility.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TEACHERS + CONTACT ===== */}
      <section id="teachers" className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Teachers */}
            <div>
              <h2 className="section-heading mb-6">हमारे शिक्षक</h2>
              {teachersLoading ? (
                <div
                  className="grid grid-cols-2 gap-4"
                  data-ocid="teachers.loading_state"
                >
                  {[1, 2, 3, 4].map((i) => (
                    <Skeleton key={i} className="h-36 w-full rounded-xl" />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(teachers ?? []).map((teacher, i) => (
                    <motion.div
                      key={teacher.name}
                      data-ocid={`teachers.item.${i + 1}`}
                      className="bg-card rounded-xl p-4 shadow-card border border-border flex items-start gap-3 hover:border-saffron/40 transition-colors"
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0 ${AVATAR_COLORS[i % AVATAR_COLORS.length]}`}
                      >
                        {getInitials(teacher.name)}
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-navy hindi text-sm leading-tight">
                          {teacher.name}
                        </p>
                        <p className="text-saffron text-xs font-medium hindi mt-0.5">
                          {teacher.subject}
                        </p>
                        <p className="text-muted-foreground text-xs hindi mt-0.5">
                          {teacher.qualification}
                        </p>
                        <Badge
                          variant="secondary"
                          className="text-xs mt-1 hindi"
                        >
                          {teacher.designation}
                        </Badge>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Contact Form */}
            <div id="contact">
              <h2 className="section-heading mb-6">संपर्क करें</h2>
              <div className="bg-card rounded-xl shadow-card border border-border overflow-hidden">
                <div className="bg-primary px-5 py-3">
                  <p className="text-white/80 text-sm hindi">
                    हमसे किसी भी प्रश्न के लिए संपर्क करें
                  </p>
                </div>
                <div className="p-5">
                  <form
                    onSubmit={handleContactSubmit}
                    className="space-y-4"
                    data-ocid="contact.panel"
                  >
                    <div>
                      <Label
                        htmlFor="contact-name"
                        className="hindi text-sm font-semibold text-navy"
                      >
                        नाम *
                      </Label>
                      <Input
                        id="contact-name"
                        data-ocid="contact.input"
                        value={contactForm.name}
                        onChange={(e) =>
                          setContactForm((p) => ({
                            ...p,
                            name: e.target.value,
                          }))
                        }
                        placeholder="आपका पूरा नाम"
                        required
                        className="mt-1 hindi"
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="contact-email"
                        className="hindi text-sm font-semibold text-navy"
                      >
                        ईमेल *
                      </Label>
                      <Input
                        id="contact-email"
                        data-ocid="contact.input"
                        type="email"
                        value={contactForm.email}
                        onChange={(e) =>
                          setContactForm((p) => ({
                            ...p,
                            email: e.target.value,
                          }))
                        }
                        placeholder="आपका ईमेल"
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="contact-message"
                        className="hindi text-sm font-semibold text-navy"
                      >
                        संदेश *
                      </Label>
                      <Textarea
                        id="contact-message"
                        data-ocid="contact.textarea"
                        value={contactForm.message}
                        onChange={(e) =>
                          setContactForm((p) => ({
                            ...p,
                            message: e.target.value,
                          }))
                        }
                        placeholder="आपका संदेश लिखें..."
                        required
                        rows={4}
                        className="mt-1 hindi"
                      />
                    </div>
                    <Button
                      type="submit"
                      data-ocid="contact.submit_button"
                      disabled={submitting}
                      className="w-full bg-saffron hover:bg-saffron/90 text-white font-bold hindi"
                    >
                      {submitting ? "भेजा जा रहा है..." : "संदेश भेजें"}
                    </Button>
                  </form>

                  <div className="mt-5 pt-5 border-t border-border space-y-3">
                    <div className="flex items-start gap-3">
                      <span className="text-saffron text-lg">📍</span>
                      <div>
                        <p className="font-semibold text-navy hindi text-sm">
                          पता
                        </p>
                        <p className="text-muted-foreground hindi text-sm">
                          शेरगढ़, जोधपुर, राजस्थान
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-saffron text-lg">📞</span>
                      <div>
                        <p className="font-semibold text-navy hindi text-sm">
                          फोन
                        </p>
                        <p className="text-muted-foreground text-sm">
                          +91-XXXXXXXXXX
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-saffron text-lg">✉️</span>
                      <div>
                        <p className="font-semibold text-navy hindi text-sm">
                          ईमेल
                        </p>
                        <p className="text-muted-foreground text-sm">
                          school@example.com
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-saffron text-lg">🕐</span>
                      <div>
                        <p className="font-semibold text-navy hindi text-sm">
                          समय
                        </p>
                        <p className="text-muted-foreground hindi text-sm">
                          सोमवार-शनिवार: 7:30 AM – 2:00 PM
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-primary text-white pt-10 pb-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/10">
            {/* Logo + Info */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="/assets/generated/school-emblem-transparent.dim_200x200.png"
                  alt="Logo"
                  className="w-12 h-12 object-contain"
                />
                <div>
                  <p className="font-bold hindi text-base leading-tight">
                    स्वामी विवेकानंद
                  </p>
                  <p className="text-white/70 hindi text-xs">आदर्श विद्या मंदिर</p>
                </div>
              </div>
              <p className="text-white/70 hindi text-sm leading-relaxed">
                ज्ञान, संस्कार और उत्कृष्टता के साथ प्रत्येक विद्यार्थी का सर्वांगीण विकास
                हमारा लक्ष्य है।
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold hindi text-base mb-4 text-saffron">
                त्वरित लिंक
              </h4>
              <ul className="space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      data-ocid="footer.link"
                      className="text-white/70 hover:text-saffron transition-colors hindi text-sm"
                    >
                      → {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-bold hindi text-base mb-4 text-saffron">
                संपर्क जानकारी
              </h4>
              <ul className="space-y-2 text-white/70 text-sm">
                <li className="hindi">📍 शेरगढ़, जोधपुर, राजस्थान</li>
                <li>📞 +91-XXXXXXXXXX</li>
                <li>✉️ school@example.com</li>
                <li className="hindi">🕐 सोम-शनि: 7:30 AM – 2:00 PM</li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-white/50 text-xs">
            <p className="hindi text-center md:text-left">
              © {new Date().getFullYear()} स्वामी विवेकानंद आदर्श विद्या मंदिर, शेरगढ़।
              सर्वाधिकार सुरक्षित।
            </p>
            <p>
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-saffron hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
