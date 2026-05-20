import { Download } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { predictAnimals } from "../api";
import { ACCEPTED_TYPES, MAX_FILE_MB } from "../config";
import DetectionCanvas from "../components/DetectionCanvas";
import LoadingProgress from "../components/LoadingProgress";
import UploadDropzone from "../components/UploadDropzone";

const HISTORY_KEY = "wildlife-detect-history";

function fileToPreview(file) {
  return URL.createObjectURL(file);
}

export default function DetectionPage() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState(() => {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 10)));
  }, [history]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const detectedSpecies = useMemo(() => {
    if (!result?.detections) return [];
    return [...new Set(result.detections.map((d) => d.label))];
  }, [result]);

  const validateFile = (candidate) => {
    if (!candidate) return "Please select an image.";
    if (!ACCEPTED_TYPES.includes(candidate.type)) {
      return "Unsupported image type. Use JPG, PNG, or WEBP.";
    }
    const maxBytes = MAX_FILE_MB * 1024 * 1024;
    if (candidate.size > maxBytes) {
      return `Image is too large. Max size is ${MAX_FILE_MB}MB.`;
    }
    return "";
  };

  const onFileSelect = (candidate) => {
    const fileError = validateFile(candidate);
    setError(fileError);
    setResult(null);
    if (fileError) return;

    setFile(candidate);
    const nextUrl = fileToPreview(candidate);
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return nextUrl;
    });
  };

  const onDetect = async () => {
    if (!file) {
      setError("Upload an image first.");
      return;
    }

    setError("");
    setLoading(true);
    setProgress(5);
    setResult(null);

    const intervalId = window.setInterval(() => {
      setProgress((prev) => (prev < 90 ? prev + 4 : prev));
    }, 220);

    try {
      const data = await predictAnimals(file, (evt) => {
        if (!evt.total) return;
        const uploadRatio = Math.round((evt.loaded / evt.total) * 20);
        setProgress((prev) => Math.max(prev, uploadRatio));
      });

      setProgress(100);
      setResult(data);

      const historyItem = {
        timestamp: new Date().toISOString(),
        fileName: file.name,
        count: data.statistics?.detected_count || 0,
        species: [...new Set((data.detections || []).map((d) => d.label))]
      };
      setHistory((prev) => [historyItem, ...prev].slice(0, 10));
    } catch (err) {
      const detail = err?.response?.data?.detail || "Detection failed. Please try another image.";
      setError(detail);
    } finally {
      window.clearInterval(intervalId);
      setLoading(false);
    }
  };

  const downloadAnnotated = () => {
    if (!result?.annotated_image_base64) return;
    const link = document.createElement("a");
    link.href = `data:image/jpeg;base64,${result.annotated_image_base64}`;
    link.download = `annotated-${file?.name || "wildlife"}.jpg`;
    link.click();
  };

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      <section className="glass-panel rounded-3xl p-6">
        <h1 className="text-2xl font-bold">Wildlife Detection</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Upload a wildlife image to identify species and visualize detections.
        </p>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="space-y-4">
            <UploadDropzone onFileSelect={onFileSelect} error={error} fileName={file?.name} />
            <button
              type="button"
              onClick={onDetect}
              disabled={loading || !file}
              className="w-full rounded-xl bg-emerald-600 px-4 py-2.5 font-medium text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Analyzing..." : "Detect Animals"}
            </button>
            <LoadingProgress progress={progress} active={loading} />
          </div>

          <div>
            {previewUrl ? (
              <DetectionCanvas imageUrl={previewUrl} detections={result?.detections || []} />
            ) : (
              <div className="flex h-full min-h-52 items-center justify-center rounded-2xl border border-dashed border-slate-300 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
                Image preview appears here
              </div>
            )}
          </div>
        </div>
      </section>

      {result ? (
        <section className="grid gap-5 lg:grid-cols-3">
          <article className="glass-panel rounded-2xl p-5 lg:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Detection Results</h2>
              <button
                type="button"
                onClick={downloadAnnotated}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-2 text-sm text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
              >
                <Download size={16} /> Download Annotated
              </button>
            </div>
            <ul className="space-y-2">
              {result.detections.length === 0 ? (
                <li className="text-sm text-slate-500">No animals detected.</li>
              ) : (
                result.detections.map((item, idx) => (
                  <li key={`${item.label}-${idx}`} className="rounded-lg border border-slate-200 p-3 text-sm dark:border-slate-700">
                    <div className="font-medium">{item.label}</div>
                    <div className="text-slate-600 dark:text-slate-300">Confidence: {(item.confidence * 100).toFixed(2)}%</div>
                    <div className="text-slate-600 dark:text-slate-300">
                      Box: ({item.bbox.x1}, {item.bbox.y1}) to ({item.bbox.x2}, {item.bbox.y2})
                    </div>
                  </li>
                ))
              )}
            </ul>
          </article>

          <article className="glass-panel rounded-2xl p-5">
            <h2 className="text-lg font-semibold">Statistics</h2>
            <p className="mt-3 text-3xl font-bold text-emerald-600 dark:text-emerald-400">
              {result.statistics.detected_count}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300">Animals detected</p>
            <h3 className="mt-5 text-sm font-semibold">Species List</h3>
            <ul className="mt-2 space-y-1 text-sm">
              {detectedSpecies.length ? detectedSpecies.map((name) => <li key={name}>- {name}</li>) : <li>None</li>}
            </ul>
          </article>
        </section>
      ) : null}

      <section className="glass-panel rounded-2xl p-5">
        <h2 className="text-lg font-semibold">Detection History</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-slate-500">
                <th className="py-2">Time</th>
                <th className="py-2">Image</th>
                <th className="py-2">Count</th>
                <th className="py-2">Species</th>
              </tr>
            </thead>
            <tbody>
              {history.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-3 text-slate-500">No history yet.</td>
                </tr>
              ) : (
                history.map((item, idx) => (
                  <tr key={`${item.timestamp}-${idx}`} className="border-t border-slate-200 dark:border-slate-700">
                    <td className="py-2">{new Date(item.timestamp).toLocaleString()}</td>
                    <td className="py-2">{item.fileName}</td>
                    <td className="py-2">{item.count}</td>
                    <td className="py-2">{item.species.join(", ") || "None"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
