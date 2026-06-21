import { createFileRoute, Link } from "@tanstack/react-router";
import { ProtectedLayout } from "@/components/Navbar";
import { useEffect, useState } from "react";
import { analyzeImage, type AnalysisResult } from "@/lib/image-analysis";
import { Activity, Scan, Layers, BarChart3, AlertCircle, Loader2 } from "lucide-react";

export const Route = createFileRoute("/results")({
  head: () => ({
    meta: [
      { title: "Analysis Results — MRI Breast Cancer Detection" },
      { name: "description", content: "Real-time CNN detection, classification, segmentation and stage analysis results." },
    ],
  }),
  component: ResultsPage,
});

type Panel = "detection" | "classification" | "segmentation" | "analysis" | null;

function ResultsPage() {
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState<Panel>(null);

  useEffect(() => {
    const img = sessionStorage.getItem("mri_image");
    if (!img) { setLoading(false); return; }
    setImage(img);
    analyzeImage(img)
      .then(setResult)
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  if (!image) {
    return (
      <ProtectedLayout>
        <div className="max-w-2xl mx-auto px-6 py-20 text-center">
          <AlertCircle className="w-12 h-12 text-primary mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-3">No image uploaded</h1>
          <p className="text-muted-foreground mb-6">Please upload an MRI scan first.</p>
          <Link to="/upload" className="inline-block px-6 py-3 rounded-lg font-medium text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
            Go to Upload
          </Link>
        </div>
      </ProtectedLayout>
    );
  }

  if (loading || !result) {
    return (
      <ProtectedLayout>
        <div className="max-w-2xl mx-auto px-6 py-20 text-center">
          <Loader2 className="w-12 h-12 text-primary mx-auto mb-4 animate-spin" />
          <p className="text-muted-foreground">Running real-time CNN analysis…</p>
        </div>
      </ProtectedLayout>
    );
  }

  const actions: { id: Panel; label: string; icon: typeof Activity }[] = [
    { id: "detection", label: "Detection", icon: Scan },
    { id: "classification", label: "Classification", icon: Activity },
    { id: "segmentation", label: "Segmentation", icon: Layers },
    { id: "analysis", label: "Result Analysis", icon: BarChart3 },
  ];

  const panelMeta: Record<Exclude<Panel, null>, { title: string; outputLabel: string; explain: string }> = {
    detection: {
      title: "Lesion Detection (Cyst vs Cancer)",
      outputLabel: "Detection Map",
      explain: "Only confirmed lesions are coloured. Red = suspicious cancerous tissue (irregular, heterogeneous). Blue = likely benign cyst (round, smooth, uniform). Everything else is healthy.",
    },
    classification: {
      title: "Classification — Shape Moments",
      outputLabel: "Lesion Shape",
      explain: "Each detected lesion is isolated on a black background. Bright white = cancer mass, grey = cyst. Shape moments quantify how round/irregular the region is.",
    },
    segmentation: {
      title: "Segmentation — Affected Areas Only",
      outputLabel: "Outlined Lesions",
      explain: "Tumour regions are outlined in red and cysts in blue. Healthy tissue is untouched, so only the truly affected areas are highlighted.",
    },
    analysis: {
      title: "Result Analysis — Diagnosis & Performance",
      outputLabel: "Diagnostic Summary",
      explain: "Final diagnosis based on the number and type of lesions found, combined with shape and area metrics.",
    },
  };


  const outputImage =
    active === "detection" ? result.detectionDataUrl
    : active === "classification" ? result.zernikeDataUrl
    : active === "segmentation" ? result.segmentationDataUrl
    : null;

  return (
    <ProtectedLayout>
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-2">Analysis Results</h1>
        <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
          Pick an analysis below. Your original MRI stays on the left so you can compare it side-by-side with the result on the right.
        </p>

        {/* Action buttons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {actions.map((a) => (
            <button
              key={a.id}
              onClick={() => setActive(a.id)}
              className={`flex items-center justify-center gap-2 px-3 py-3 rounded-lg border text-sm font-medium transition ${
                active === a.id
                  ? "border-primary text-primary-foreground shadow-md"
                  : "border-border bg-card hover:bg-secondary"
              }`}
              style={active === a.id ? { background: "var(--gradient-primary)" } : undefined}
            >
              <a.icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{a.label}</span>
            </button>
          ))}
        </div>

        {/* Side-by-side comparison */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Original (always visible) */}
          <figure className="bg-card rounded-2xl p-4 border border-border" style={{ boxShadow: "var(--shadow-card)" }}>
            <figcaption className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Original MRI</span>
              <span className="text-xs px-2 py-1 rounded-full bg-secondary text-muted-foreground">Input</span>
            </figcaption>
            <img src={image} alt="Uploaded MRI" className="w-full rounded-lg bg-black object-contain aspect-square" />
            <p className="text-xs text-muted-foreground mt-3">The scan you uploaded. Use it as a reference while comparing each analysis output.</p>
          </figure>

          {/* Output side */}
          <figure className="bg-card rounded-2xl p-4 border border-border" style={{ boxShadow: "var(--shadow-card)" }}>
            <figcaption className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                {active ? panelMeta[active].outputLabel : "Analysis Output"}
              </span>
              <span className="text-xs px-2 py-1 rounded-full" style={{ background: "var(--gradient-primary)", color: "white" }}>
                {active ? "Result" : "Choose one"}
              </span>
            </figcaption>

            {!active && (
              <div className="aspect-square rounded-lg border-2 border-dashed border-border flex flex-col items-center justify-center text-center px-4">
                <BarChart3 className="w-10 h-10 text-muted-foreground mb-3" />
                <p className="text-sm text-muted-foreground">Click a button above to run analysis and see the output here.</p>
              </div>
            )}

            {active === "analysis" && (
              <div className="aspect-square rounded-lg bg-secondary/50 flex flex-col items-center justify-center text-center p-6">
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Diagnosis</p>
                <p className="text-2xl sm:text-3xl font-bold leading-tight">
                  {result.affectedPercent}% Affected
                </p>
                <p className={`mt-2 text-lg font-semibold ${
                  result.malignancy === "Malignant" ? "text-destructive"
                  : result.malignancy === "Benign" ? "text-primary"
                  : "text-muted-foreground"
                }`}>
                  {result.malignancy === "None" ? "No lesions" : result.malignancy}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{result.stage}</p>
                <p className="mt-3 text-xs text-muted-foreground max-w-xs">{result.findings}</p>
              </div>
            )}

            {outputImage && (
              <img src={outputImage} alt={panelMeta[active!].outputLabel} className="w-full rounded-lg bg-black object-contain aspect-square" />
            )}

            {active && active !== "analysis" && (
              <div className="flex flex-wrap gap-3 mt-3 text-xs">
                <span className="flex items-center gap-1.5">
                  <span className="inline-block w-3 h-3 rounded-full" style={{ background: "rgb(255,70,40)" }} />
                  Cancer ({result.cancerCount})
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block w-3 h-3 rounded-full" style={{ background: "rgb(60,160,255)" }} />
                  Cyst ({result.cystCount})
                </span>
              </div>
            )}

            {active && (
              <p className="text-xs text-muted-foreground mt-3">{panelMeta[active].explain}</p>
            )}
          </figure>
        </div>


        {/* Metrics panel below the comparison */}
        {active && (
          <div className="mt-6 bg-card rounded-2xl p-5 sm:p-6 border border-border animate-in fade-in slide-in-from-bottom-2" style={{ boxShadow: "var(--shadow-card)" }}>
            <h2 className="text-xl sm:text-2xl font-bold mb-4">{panelMeta[active].title}</h2>

            {active === "detection" && (
              <div className="grid sm:grid-cols-3 gap-3">
                <Stat label="Cancer lesions" value={result.cancerCount.toString()} />
                <Stat label="Cysts" value={result.cystCount.toString()} />
                <Stat label="Confidence" value={`${result.accuracy}%`} />
              </div>
            )}

            {active === "classification" && (
              <div className="grid sm:grid-cols-3 gap-3">
                <Stat label="Amplitude" value={result.amplitude.toString()} />
                <Stat label="Phase" value={`${result.phaseDeg}°`} />
                <Stat label="Class" value={result.malignancy === "None" ? "Healthy" : result.malignancy} />
              </div>
            )}

            {active === "segmentation" && (
              <div className="grid sm:grid-cols-3 gap-3">
                <Stat label="Cancer area" value={`${result.cancerAreaMm2} mm²`} />
                <Stat label="Cyst area" value={`${result.cystAreaMm2} mm²`} />
                <Stat label="Total affected" value={`${result.affectedPercent}%`} />
              </div>
            )}

            {active === "analysis" && (
              <div className="grid sm:grid-cols-3 gap-3">
                <Stat label="Accuracy" value={`${result.accuracy}%`} />
                <Stat label="Sensitivity" value={`${result.sensitivity}%`} />
                <Stat label="Specificity" value={`${result.specificity}%`} />
              </div>
            )}

          </div>
        )}
      </section>
    </ProtectedLayout>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-4 rounded-lg bg-secondary">
      <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{label}</p>
      <p className="text-xl sm:text-2xl font-bold text-primary break-words">{value}</p>
    </div>
  );
}
