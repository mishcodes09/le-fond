import Image from "next/image";

// Device frame adapted from Madolo's projects/SocialProofSection.js.
export function PhoneMockup({ src, alt }) {
  return <span className="project-phone"><span className="project-phone-device">
    <span className="project-phone-shell" aria-hidden="true" />
    <span className="project-phone-side project-phone-mute" aria-hidden="true" />
    <span className="project-phone-side project-phone-volume-up" aria-hidden="true" />
    <span className="project-phone-side project-phone-volume-down" aria-hidden="true" />
    <span className="project-phone-side project-phone-power" aria-hidden="true" />
    <span className="project-phone-screen">
      <span className="project-phone-status" aria-hidden="true">
        <span className="project-phone-time">9:41</span>
        <span className="project-phone-island" />
        <span className="project-phone-icons">
          <span className="project-phone-signal">{[3, 5, 7, 9].map(height => <span key={height} style={{ height }} />)}</span>
          <svg viewBox="0 0 24 24" fill="none" width="12" height="12"><path d="M1.42 9a16 16 0 0 1 21.16 0M5 12.55a11 11 0 0 1 14.08 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          <span className="project-phone-battery"><span /></span>
        </span>
      </span>
      <span className="project-phone-content"><Image src={src} alt={alt} width={390} height={844} sizes="278px" /></span>
      <span className="project-phone-home" aria-hidden="true" />
    </span>
  </span></span>;
}
