import React, { useId, useRef } from 'react';
import { cvTracks } from '../data/cvs';

function DocumentIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Z" />
      <path d="M14 3v6h6M8 13h8M8 17h5" />
    </svg>
  );
}

function ExternalIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 3h7v7M21 3l-9 9M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5" />
    </svg>
  );
}

export default function CvChooser() {
  const dialogId = useId();
  const dialogRef = useRef(null);
  const firstOptionRef = useRef(null);

  function openDialog() {
    dialogRef.current.showModal();
    firstOptionRef.current?.focus();
  }

  function closeOnBackdrop(event) {
    if (event.target !== event.currentTarget) return;
    const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
      dialogRef.current.close();
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        aria-haspopup="dialog"
        aria-controls={dialogId}
        className="flex items-center gap-2 px-6 py-3 bg-white text-slate-900 font-bold rounded-lg shadow-md hover:bg-blue-50 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 transition-all duration-200"
      >
        <DocumentIcon className="w-5 h-5" />
        View CV
      </button>

      <dialog
        id={dialogId}
        ref={dialogRef}
        aria-labelledby={`${dialogId}-title`}
        aria-describedby={`${dialogId}-description`}
        onClick={closeOnBackdrop}
        className="fixed inset-0 m-auto h-fit max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-xl overflow-y-auto rounded-2xl border border-gray-200 bg-white p-0 text-left text-gray-900 shadow-2xl backdrop:bg-slate-950/70 backdrop:backdrop-blur-sm"
      >
        <div className="relative p-6 sm:p-8">
          <button
            type="button"
            onClick={() => dialogRef.current.close()}
            aria-label="Close CV chooser"
            className="absolute right-4 top-4 rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="m6 6 12 12M6 18 18 6" />
            </svg>
          </button>

          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <DocumentIcon className="h-7 w-7" />
          </div>
          <h2 id={`${dialogId}-title`} className="text-2xl font-bold">My CVs</h2>
          <p id={`${dialogId}-description`} className="mt-2 text-sm leading-6 text-gray-600">
            Choose a focus area and the level of detail you need.
          </p>

          <ul aria-label="CV focus areas" className="mt-6 space-y-3">
            {cvTracks.map((track, trackIndex) => (
              <li
                key={track.id}
                className="rounded-xl border border-gray-200 bg-white p-4"
              >
                <h3 className="font-semibold text-gray-900">{track.title}</h3>
                <p className="mt-1 text-sm leading-6 text-gray-600">{track.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {track.versions.map((version, versionIndex) => (
                    <a
                      key={version.id}
                      ref={trackIndex === 0 && versionIndex === 0 ? firstOptionRef : null}
                      href={version.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${track.title} ${version.label} (${version.pages} ${version.pages === 1 ? 'page' : 'pages'} PDF, opens in a new tab)`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-800 transition-colors hover:border-blue-400 hover:bg-blue-50/50 hover:text-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                    >
                      <span>{version.label}</span>
                      <ExternalIcon className="h-3.5 w-3.5 shrink-0 text-blue-600" />
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}
