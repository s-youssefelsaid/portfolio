import { profile } from '../content/portfolio';
import { Monogram } from './Monogram';

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="page flex flex-col gap-6 py-10 text-[0.92rem] text-fg-muted sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Monogram className="h-7 w-7" />
          <span>© {new Date().getFullYear()} {profile.name}</span>
        </div>
        <div className="flex flex-wrap gap-x-7 gap-y-2">
          <a className="link-line" href={profile.cv} target="_blank" rel="noopener">View CV</a>
          <a className="link-line" href={profile.cv} download={profile.cvDownloadName}>Download CV</a>
          <a className="link-line" href="#home">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
