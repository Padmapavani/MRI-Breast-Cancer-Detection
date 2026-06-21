import { createFileRoute } from "@tanstack/react-router";
import { ProtectedLayout } from "@/components/Navbar";
import { Heart, Lightbulb, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — MRI Breast Cancer Detection" },
      { name: "description", content: "Learn about breast cancer, suggestions, and precautions." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <ProtectedLayout>
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-center mb-3">About Breast Cancer</h1>
        <p className="text-center text-muted-foreground mb-12">
          Awareness, early detection and lifestyle choices that save lives.
        </p>

        <Card icon={Heart} title="What is Breast Cancer?">
          <p>
            Breast cancer is a disease in which cells in the breast grow uncontrollably,
            forming a tumor that can often be seen on an X-ray or felt as a lump.
            It is the most common cancer in women worldwide, but with early detection
            the survival rate exceeds 90%. Tumors may be benign (non-cancerous) or
            malignant (cancerous), and MRI scans help radiologists distinguish between
            them by revealing tissue density, shape and vascular activity.
          </p>
        </Card>

        <Card icon={Lightbulb} title="Suggestions">
          <ul className="space-y-2 list-disc list-inside">
            <li>Perform a monthly breast self-examination starting at age 20.</li>
            <li>Get a clinical breast exam every 1–3 years (every year after 40).</li>
            <li>Schedule a screening mammogram annually after age 40.</li>
            <li>Discuss MRI screening if you have a family history or BRCA mutation.</li>
            <li>Report any lump, dimpling, nipple discharge or skin change immediately.</li>
            <li>Maintain personal health records — early changes matter most.</li>
          </ul>
        </Card>

        <Card icon={ShieldCheck} title="Precautions">
          <ul className="space-y-2 list-disc list-inside">
            <li>Maintain a healthy body weight and exercise at least 30 minutes daily.</li>
            <li>Limit alcohol consumption — even small amounts increase risk.</li>
            <li>Avoid smoking and exposure to second-hand smoke.</li>
            <li>Eat a balanced diet rich in fruits, vegetables and whole grains.</li>
            <li>Breastfeed when possible — it lowers lifetime breast cancer risk.</li>
            <li>Limit hormone replacement therapy after menopause.</li>
            <li>Know your family history and consult a genetic counselor if needed.</li>
          </ul>
        </Card>
      </section>
    </ProtectedLayout>
  );
}

function Card({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof Heart;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-6 bg-card rounded-2xl p-6 border border-border" style={{ boxShadow: "var(--shadow-card)" }}>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
          <Icon className="w-5 h-5 text-primary-foreground" />
        </div>
        <h2 className="text-2xl font-bold">{title}</h2>
      </div>
      <div className="text-muted-foreground leading-relaxed">{children}</div>
    </div>
  );
}
