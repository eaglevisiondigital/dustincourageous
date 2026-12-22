const paths = {
 library:'M3 4q5-2 9 1 4-3 9-1v16q-5-2-9 1-4-3-9-1z M12 5v16',
 coloring:'M12 3a9 9 0 0 0 0 18c4 0-1-6 4-6 7 0 7-12-4-12Z M7 11h.5M10 7h.5M15 8h.5M17 11h.5',
 club:'m3 6 4 4 5-7 5 7 4-4-2 11H5ZM6 21h12',
 account:'M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM4 21c0-9 16-9 16 0',
 device:'M3 4h18v13H3ZM12 17v3m-5 1h10',
 lock:'M5 10h14v11H5ZM8 10V7a4 4 0 1 1 8 0v3M12 14v3',
 check:'m4 12 5 5 11-11',
 bookmark:'M6 3h12v18l-6-4-6 4Z',
 expand:'M3 10V3h7M14 3h7v7m0 4v7h-7M3 14v7h7',
 undo:'M4 10h10a6 6 0 0 1 0 12h-3 M10 4l-6 6 6 6',
 redo:'M20 10H10a6 6 0 0 0 0 12h3M14 4l6 6-6 6',
 star:'m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',
 mail:'M3 5h18v14H3ZM3 6l9 7 9-7',
};
export const icon = name => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2"><path d="'+paths[name]+'"/></svg>';
