// Line icons for each track (/for/<slug>), one style: 24px box, 1.6 stroke, currentColor. Same set as the home page.
module.exports = {
 "negotiation-skills": "<path d=\"M3 5.5A1.5 1.5 0 0 1 4.5 4h9A1.5 1.5 0 0 1 15 5.5v5a1.5 1.5 0 0 1-1.5 1.5H8l-3 2.5V12h-.5A1.5 1.5 0 0 1 3 10.5z\"/><path d=\"M15 8h4.5A1.5 1.5 0 0 1 21 9.5v5a1.5 1.5 0 0 1-1.5 1.5H19v2.5L16 16h-4.5A1.5 1.5 0 0 1 10 14.5V12\"/>",
 "procurement": "<rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"2\"/><path d=\"M9 4V3h6v1\"/><path d=\"M8.5 10l1.5 1.5 2.5-3M8.5 16l1.5 1.5 2.5-3\"/><path d=\"M14.5 10.5h2M14.5 16.5h2\"/>",
 "sales": "<path d=\"M3 12.6V4.5A1.5 1.5 0 0 1 4.5 3h8.1a1.5 1.5 0 0 1 1.06.44l6.9 6.9a1.5 1.5 0 0 1 0 2.12l-8.1 8.1a1.5 1.5 0 0 1-2.12 0l-6.9-6.9A1.5 1.5 0 0 1 3 12.6z\"/><circle cx=\"8\" cy=\"8\" r=\"1.6\"/>",
 "managers": "<circle cx=\"9\" cy=\"8\" r=\"3\"/><path d=\"M3.5 19.5c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5\"/><circle cx=\"16.5\" cy=\"9\" r=\"2.4\"/><path d=\"M15.6 14.6c2.4-.3 4.3 1.2 4.9 4.4\"/>",
 "property": "<path d=\"M3.5 11L12 4l8.5 7\"/><path d=\"M5.5 9.5V20h13V9.5\"/><path d=\"M10 20v-5.5h4V20\"/>",
 "freelancers": "<rect x=\"4.5\" y=\"5\" width=\"15\" height=\"10\" rx=\"1.5\"/><path d=\"M2.5 18.5h19l-1.2-2H3.7z\"/>",
 "founders": "<path d=\"M12 3c3.2 2.2 4.8 5.3 4.6 9.3L14 15h-4l-2.6-2.7C7.2 8.3 8.8 5.2 12 3z\"/><circle cx=\"12\" cy=\"9\" r=\"1.6\"/><path d=\"M9.5 15.5L8 20l2.6-1.8M14.5 15.5L16 20l-2.6-1.8\"/><path d=\"M7.4 12.3L5 14.5v3l3.3-2.4M16.6 12.3L19 14.5v3l-3.3-2.4\"/>",
 "students": "<path d=\"M2.5 9L12 5l9.5 4L12 13z\"/><path d=\"M6.5 11v4.5c1.6 1.5 3.4 2.2 5.5 2.2s3.9-.7 5.5-2.2V11\"/><path d=\"M21.5 9v5\"/>"
};
module.exports.svg = (slug, cls = 'ticon') => module.exports[slug] ? `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${module.exports[slug]}</svg>` : '';
