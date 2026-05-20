import { AlertTriangle, UploadCloud } from "lucide-react";

export default function UploadDropzone({ onFileSelect, error, fileName }) {
  const onDrop = (event) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file) onFileSelect(file);
  };

  return (
    <div className="space-y-3">
      <label
        onDragOver={(e) => e.preventDefault()}
        onDrop={onDrop}
        className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-emerald-500/50 bg-emerald-500/5 p-8 text-center transition hover:bg-emerald-500/10"
      >
        <UploadCloud className="mb-3 text-emerald-600 dark:text-emerald-400" size={32} />
        <p className="font-medium">Drag and drop wildlife image here</p>
        <p className="text-sm text-slate-600 dark:text-slate-300">or click to browse</p>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => onFileSelect(e.target.files?.[0])}
          className="hidden"
        />
      </label>

      {fileName ? <p className="text-sm text-emerald-700 dark:text-emerald-400">Selected: {fileName}</p> : null}

      {error ? (
        <p className="flex items-center gap-2 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-600 dark:text-red-400">
          <AlertTriangle size={16} />
          {error}
        </p>
      ) : null}
    </div>
  );
}
