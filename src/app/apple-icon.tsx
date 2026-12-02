import { ImageResponse } from 'next/og';
import { logoMarkPath } from '@/components/site/logo';

/**
 * Home-screen icon for iOS: the white bolt on the dark page background. iOS
 * rounds the corners itself and needs an opaque image, so the tab favicon
 * (src/app/icon.svg, transparent) can't double as this.
 */
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', background: '#141414' }}>
        <svg width={112} height={112} viewBox="0 0 24 24" fill="#ffffff">
          <path d={logoMarkPath} />
        </svg>
      </div>
    ),
    size,
  );
}
