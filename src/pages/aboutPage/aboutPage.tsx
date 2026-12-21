import { NorthEastIcon } from '../../assets/icons/iconNorthEast';

const RS_SCHOOL_COURSE_URL = 'https://rs.school/courses/reactjs';
const GITHUB_URL = 'https://github.com/behzodmuxiddinov';

export function AboutPage() {
  return (
    <div className="flex flex-col gap-8 py-6 lg:flex-row lg:items-start">
      <section className="flex min-w-0 flex-1 flex-col gap-4">
        <h1 className="m-0 font-display text-3xl font-bold">About this app</h1>
        <p className="m-0 max-w-prose text-lg leading-relaxed text-fg-soft">
          A single-page character catalog built for RS School React, Task 2: Routing. Page, search
          and the selected character all live in the URL, so any view can be bookmarked, shared and
          reloaded.
        </p>
        <ul className="m-0 flex flex-col gap-1.5 pl-5 text-fg-soft">
          <li>Data: Rick &amp; Morty API</li>
          <li>Stack: Vite, React, TypeScript, React Router, Tailwind CSS, Vitest, Playwright</li>
        </ul>
        <a
          href={RS_SCHOOL_COURSE_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-2 inline-flex h-input items-center gap-2 self-start rounded-md bg-accent px-5 text-button font-semibold text-on-accent no-underline transition-colors hover:bg-accent-hover hover:text-on-accent"
        >
          RS School React course
          <NorthEastIcon className="w-6 h-6" />
        </a>
      </section>

      <aside
        aria-label="Author"
        className="flex w-full flex-col gap-3.5 rounded-xl border border-line-strong bg-surface p-6 lg:w-96"
      >
        <span className="text-sm tracking-wide text-fg-muted uppercase">Author</span>
        <div className="flex items-center gap-3.5">
          <span
            aria-hidden="true"
            className="flex size-14 items-center justify-center rounded-full bg-tint-4 font-display text-xl font-bold"
          >
            BM
          </span>
          <div>
            <p className="m-0 text-lg font-semibold">Behzod Muxiddinov</p>
            <p className="m-0 mt-0.5 text-fg-muted">RS School student</p>
          </div>
        </div>
        <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="self-start">
          GitHub profile
        </a>
      </aside>
    </div>
  );
}
