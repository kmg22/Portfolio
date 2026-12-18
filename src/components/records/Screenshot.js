import { useRef, useState } from "react";

export default function Screenshot({ src, width, height, caption, alt, zoom }) {
  const dialog = useRef(null);
  const canvas = useRef(null);
  const [enlarged, setEnlarged] = useState(false);
  const original = zoom === "original";
  const dialogWidth = original ? width + 20 : Math.min(1100, Math.round(width * 1.4));

  function setZoom(next) {
    setEnlarged(next);
    canvas.current.scrollTo(0, 0);
  }

  function open() {
    dialog.current.showModal();
    setZoom(original && canvas.current.clientWidth >= width);
  }

  return (
    <figure className="proof">
      <button type="button" className="view-proof" aria-haspopup="dialog"
        aria-label={caption + " 크게 보기"} onClick={open}>
        <img src={src} width={width} height={height} alt={alt} loading="lazy" decoding="async" />
        <svg className="expand-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14 4h6v6m0-6-7 7M4 14v6h6m-6 0 7-7" />
        </svg>
      </button>
      <figcaption>{caption}</figcaption>
      <dialog
        ref={dialog}
        className={enlarged ? "proof-viewer enlarged" : "proof-viewer"}
        data-zoom={zoom}
        aria-label={caption}
        style={{ "--proof-width": dialogWidth + "px", "--natural": width + "px" }}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="proof-bar">
          <h3>{caption}</h3>
          <button type="button" className="magnify" aria-pressed={enlarged}
            onClick={() => setZoom(!enlarged)}>
            {enlarged ? "화면 맞춤" : original ? "원본 크기" : "확대"}
          </button>
          <button type="button" className="dismiss" aria-label="이미지 닫기"
            onClick={() => dialog.current.close()}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18" /></svg>
          </button>
        </div>
        <div ref={canvas} className="proof-canvas">
          <img src={src} alt={alt} loading="lazy" />
        </div>
      </dialog>
    </figure>
  );
}
