export function Footer() {
  return (
    <footer className="border-t border-neutral-800/50 py-12 px-6 md:px-12 lg:px-20">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-amber-700" />
          <span className="text-[11px] tracking-[0.3em] uppercase text-neutral-600">
            Percolypse
          </span>
        </div>
        <div className="flex items-center gap-8 text-[10px] tracking-widest uppercase text-neutral-700">
          <a href="#engine" className="hover:text-amber-600 transition-colors">
            Architecture
          </a>
          <a href="/docs" className="hover:text-amber-600 transition-colors">
            Documentation
          </a>
          <a
            href="https://x.com/percolypse"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-amber-600 transition-colors"
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            Twitter
          </a>
        </div>
        <span className="text-[10px] text-neutral-800">
          A fork of Percolator CLI
        </span>
      </div>
    </footer>
  );
}
