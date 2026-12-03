import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import type { Garment } from "./data";
import { ClothStage } from "./engine";

export type StageHandle = { gust: () => void };

type Props = {
  garments: Garment[];
  order: string[];
  dimmed: Set<string>;
  reduced: boolean;
  large?: boolean;
  paused?: boolean;
  className?: string;
  labels?: { current: Map<string, HTMLElement> };
  onSelect?: (id: string) => void;
  onHover?: (id: string | null) => void;
  onFail?: () => void;
  autoGust?: boolean;
};

export const Stage = forwardRef<StageHandle, Props>(function Stage(
  { garments, order, dimmed, reduced, large, paused, className, labels, onSelect, onHover, onFail, autoGust },
  ref,
) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<ClothStage | null>(null);
  const cb = useRef({ onSelect, onHover });
  cb.current = { onSelect, onHover };

  useEffect(() => {
    let s: ClothStage;
    try {
      s = new ClothStage(canvas.current!, {
        garments,
        order,
        reduced,
        large,
        onSelect: (id) => cb.current.onSelect?.(id),
        onHover: (id) => cb.current.onHover?.(id),
        label: (id) => labels?.current.get(id),
      });
    } catch {
      onFail?.();
      return;
    }
    stage.current = s;
    const timer = autoGust && !reduced ? window.setTimeout(() => s.gustNow(), 900) : 0;
    return () => {
      window.clearTimeout(timer);
      s.dispose();
      stage.current = null;
    };
    // The stage is rebuilt only when the set of garments changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [garments.map((g) => g.id).join(","), reduced, large]);

  useEffect(() => {
    stage.current?.layout(order, dimmed);
  }, [order.join(","), [...dimmed].join(",")]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    stage.current?.setPaused(!!paused);
  }, [paused]);

  useImperativeHandle(ref, () => ({ gust: () => stage.current?.gustNow() }), []);

  return <canvas ref={canvas} className={className} aria-hidden="true" />;
});
