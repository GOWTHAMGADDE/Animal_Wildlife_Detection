import { useEffect, useMemo, useRef, useState } from "react";

export default function DetectionCanvas({ imageUrl, detections }) {
  const imgRef = useRef(null);
  const [displaySize, setDisplaySize] = useState({ width: 1, height: 1 });

  useEffect(() => {
    const updateSize = () => {
      if (!imgRef.current) return;
      setDisplaySize({
        width: imgRef.current.clientWidth || 1,
        height: imgRef.current.clientHeight || 1
      });
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [imageUrl]);

  const boxes = useMemo(() => {
    if (!imgRef.current || !detections?.length) return [];
    const naturalW = imgRef.current.naturalWidth || 1;
    const naturalH = imgRef.current.naturalHeight || 1;
    const scaleX = displaySize.width / naturalW;
    const scaleY = displaySize.height / naturalH;

    return detections.map((d, index) => ({
      id: `${d.label}-${index}`,
      label: d.label,
      confidence: d.confidence,
      left: d.bbox.x1 * scaleX,
      top: d.bbox.y1 * scaleY,
      width: (d.bbox.x2 - d.bbox.x1) * scaleX,
      height: (d.bbox.y2 - d.bbox.y1) * scaleY
    }));
  }, [detections, displaySize]);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-300 dark:border-slate-700">
      <img
        ref={imgRef}
        src={imageUrl}
        alt="Uploaded for wildlife detection"
        className="max-h-[460px] w-full object-contain bg-black/20"
        onLoad={() => {
          if (imgRef.current) {
            setDisplaySize({
              width: imgRef.current.clientWidth || 1,
              height: imgRef.current.clientHeight || 1
            });
          }
        }}
      />
      <div className="pointer-events-none absolute inset-0">
        {boxes.map((box) => (
          <div
            key={box.id}
            className="absolute border-2 border-emerald-400"
            style={{ left: box.left, top: box.top, width: box.width, height: box.height }}
          >
            <span className="absolute -top-7 left-0 rounded bg-emerald-500 px-2 py-1 text-xs font-semibold text-white">
              {box.label} {(box.confidence * 100).toFixed(1)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
