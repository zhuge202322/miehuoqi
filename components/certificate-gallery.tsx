"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { CertificateImage } from "@/lib/resources";
import styles from "./certificate-gallery.module.css";

type CertificateGalleryProps = {
  certificates: CertificateImage[];
  labels?: {
    close?: string;
    next?: string;
    open?: string;
    previous?: string;
  };
};

export function CertificateGallery({ certificates, labels }: CertificateGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const active = activeIndex === null ? null : certificates[activeIndex];
  const activePosition = activeIndex === null ? 0 : activeIndex + 1;
  const openLabel = labels?.open ?? "Open";
  const closeLabel = labels?.close ?? "Close certificate preview";
  const previousLabel = labels?.previous ?? "Previous";
  const nextLabel = labels?.next ?? "Next";

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }

      if (event.key === "ArrowRight") {
        setActiveIndex((current) =>
          current === null ? current : (current + 1) % certificates.length
        );
      }

      if (event.key === "ArrowLeft") {
        setActiveIndex((current) =>
          current === null
            ? current
            : (current - 1 + certificates.length) % certificates.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, certificates.length]);

  return (
    <>
      <div className={styles.certificateGrid}>
        {certificates.map((item, index) => (
          <button
            aria-label={`${openLabel} ${item.title}`}
            className={styles.certificateCard}
            key={item.image}
            onClick={() => setActiveIndex(index)}
            type="button"
          >
            <div className={styles.certificateImage}>
              <Image
                alt={item.title}
                fill
                sizes="(max-width: 760px) 44vw, (max-width: 1100px) 25vw, 220px"
                src={item.image}
              />
            </div>
            <span>{item.title}</span>
          </button>
        ))}
      </div>

      {active && (
        <div
          aria-modal="true"
          className={styles.viewer}
          aria-labelledby="certificate-viewer-title"
          onClick={() => setActiveIndex(null)}
          role="dialog"
        >
          <div className={styles.viewerPanel} onClick={(event) => event.stopPropagation()}>
            <div className={styles.viewerTopbar}>
              <span id="certificate-viewer-title">{active.title}</span>
              <button
                aria-label={closeLabel}
                onClick={() => setActiveIndex(null)}
                type="button"
              >
                <X aria-hidden="true" size={20} />
              </button>
            </div>
            <div className={styles.viewerImage}>
              <Image
                alt={active.title}
                fill
                priority
                sizes="90vw"
                src={active.image}
              />
            </div>
            <div className={styles.viewerControls}>
              <button
                onClick={() =>
                  setActiveIndex((current) =>
                    current === null
                      ? current
                      : (current - 1 + certificates.length) % certificates.length
                  )
                }
                type="button"
              >
                {previousLabel}
              </button>
              <span>
                {activePosition} / {certificates.length}
              </span>
              <button
                onClick={() =>
                  setActiveIndex((current) =>
                    current === null ? current : (current + 1) % certificates.length
                  )
                }
                type="button"
              >
                {nextLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
