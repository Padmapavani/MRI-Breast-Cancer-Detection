import { createFileRoute, Link } from "@tanstack/react-router";
import { ProtectedLayout } from "@/components/Navbar";
import heroBg from "@/assets/hero-bg.jpg";
import { Upload, ShieldCheck, Zap, Microscope } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MRI Breast Cancer Detection — Home" },
      { name: "description", content: "Real-time AI-powered MRI breast cancer detection, classification and segmentation system." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <ProtectedLayout>
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
          aria-hidden
        />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} aria-hidden />
        <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-32 text-center text-primary-foreground">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur text-xs font-semibold tracking-wider uppercase mb-6">
            AI-Powered Medical Imaging
          </span>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Early Detection,<br />Better Outcomes
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl opacity-95 mb-10">
            A real-time MRI breast cancer detection system using CNN-based analysis,
            Zernike moments, and intelligent segmentation to identify and classify
            tumors with clinical-grade accuracy.
          </p>
          <Link
            to="/upload"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-primary font-semibold text-lg shadow-2xl hover:scale-105 transition-transform"
          >
            <Upload className="w-5 h-5" /> Upload and Predict
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">How It Works</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Our system combines convolutional neural networks with classical image
          analysis techniques for accurate, real-time breast cancer detection.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Zap, title: "Detection", desc: "CNN highlights cancerous regions on the MRI with a heatmap filter." },
            { icon: Microscope, title: "Classification", desc: "Zernike moments compute shape amplitude and phase descriptors." },
            { icon: ShieldCheck, title: "Segmentation", desc: "Threshold-based segmentation measures affected area in mm²." },
          ].map((f) => (
            <div
              key={f.title}
              className="p-6 rounded-2xl bg-card border border-border hover:-translate-y-1 transition-transform"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: "var(--gradient-primary)" }}>
                <f.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </ProtectedLayout>
  );
}
