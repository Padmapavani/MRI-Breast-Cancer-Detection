import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ProtectedLayout } from "@/components/Navbar";
import { useState } from "react";
import { UploadCloud, FileImage, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/upload")({
  head: () => ({
    meta: [
      { title: "Upload MRI — Breast Cancer Detection" },
      { name: "description", content: "Upload an MRI scan for real-time breast cancer detection and analysis." },
    ],
  }),
  component: UploadPage,
});

function UploadPage() {
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const onFile = (f: File | null) => {
    if (!f) return;
    setFile(f);
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(f);
  };

  const handleUpload = () => {
    if (!preview) {
      alert("Please choose an MRI image first.");
      return;
    }
    sessionStorage.setItem("mri_image", preview);
    navigate({ to: "/results" });
  };

  return (
    <ProtectedLayout>
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-center mb-3">Upload MRI Scan</h1>
        <p className="text-center text-muted-foreground mb-10">
          Choose a breast MRI image (JPEG / PNG) to begin real-time analysis.
        </p>

        <div
          className="rounded-2xl border-2 border-dashed border-border bg-card p-10 text-center"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          {preview ? (
            <div className="flex flex-col items-center gap-4">
              <img src={preview} alt="MRI preview" className="max-h-64 rounded-lg shadow-md" />
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>{file?.name}</span>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3 py-8">
              <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
                <FileImage className="w-8 h-8 text-primary-foreground" />
              </div>
              <p className="text-muted-foreground">No file selected</p>
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <label className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border bg-background hover:bg-secondary font-medium transition cursor-pointer">
              <FileImage className="w-4 h-4" /> Choose File
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => onFile(e.target.files?.[0] ?? null)}
              />
            </label>
            <button
              type="button"
              onClick={handleUpload}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-primary-foreground hover:opacity-90 transition"
              style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-elegant)" }}
            >
              <UploadCloud className="w-4 h-4" /> Upload
            </button>
          </div>
        </div>
      </section>
    </ProtectedLayout>
  );
}
