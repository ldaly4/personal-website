/* All editable website content lives here. No build step required.
   Add an object: copy an item in objects, choose an art key from illustrations.js,
   set position as percentages of the desktop desk, and add a book with the same id.
   Set book: null to show a single coming-soon spread for that object.
   Add a photo: set image: 'assets/your-photo.webp', alt: 'Describe the photo',
   and caption on a spread. Images are lazy-loaded. Keep photos in assets/.
   Edit contacts below with your real URLs; example URLs are intentionally labelled.
   Intro copy and scrapbook text are concept placeholders, not biography claims. */
window.DESK_CONTENT = {
  name: 'Lucy Daly',
  greeting: 'Oh, hello there.',
  notebookNote: ['A few projects,', 'a little curiosity,', '& a very full notebook.'],
  instruction: 'Pick an object. Its story appears right here in this notebook.',
  comingSoon: { kicker: 'A chapter in the making', paragraphs: ['These pages are still being put together. This is where the notes, photographs and little details of this project will go.', 'Pick the racing car for a first look at the Formula Trinity chapter.'], caption: 'A little preview of a story to come.', note: 'Another little piece of my world.', sticker: 'coming soon' },
  intro: 'Making things, figuring things out, and following the interesting bits.',
  contactNote: 'Draft intro · contact links to be added',
  contacts: [
    { label: 'Email ↗', url: 'mailto:hello@example.com', example: true },
    { label: 'LinkedIn ↗', url: 'https://www.linkedin.com/', example: true },
    { label: 'GitHub ↗', url: 'https://github.com/', example: true }
  ],
  objects: [
    { id: 'formula-trinity', label: 'Formula Trinity', art: 'car', position: { x: 35, y: 0, width: 23, rotation: -22 }, note: 'start here ↴', book: 'formula-trinity' },
    { id: 'hardware-projects', label: 'Hardware Projects', art: 'hardware', position: { x: 1, y: 7, width: 21, rotation: -17 }, book: null },
    { id: 'water-projects', label: 'Water Projects', art: 'water', position: { x: 8, y: 73, width: 20, rotation: 9 }, book: null },
    { id: 'vapebox', label: 'VapeBox', art: 'vapebox', position: { x: 1, y: 43, width: 17, rotation: -13 }, book: null },
    { id: 'software-projects', label: 'Software Projects', art: 'mouse', position: { x: 82, y: 36, width: 16, rotation: -16 }, book: null },
    { id: 'arts-and-crafts', label: 'Arts and Crafts', art: 'crafts', position: { x: 76, y: 72, width: 23, rotation: 17 }, book: null },
    { id: 'work-history', label: 'Work History', art: 'sticky', position: { x: 0, y: 0, width: 0, rotation: -5 }, book: null }
  ],
  books: {
    'formula-trinity': {
      title: 'Formula Trinity', kicker: 'Engineering · a team effort', cover: '#a54a3f', art: 'car',
      spreads: [
        { kicker: '01 / The starting grid', title: 'A small car.\nA big undertaking.',
          paragraphs: ['This is where the Formula Trinity story will live: the people, the process, and the little details that make a racing car come together.', 'For now, these pages are a sketch of the scrapbook. Real project notes, photographs and my part in the team will go here.'],
          illustration: 'car', caption: 'A little model of a much bigger project.', sticker: 'built together', note: 'Every good project starts with a slightly ambitious idea.', tint: '#dae2d5' },
        { kicker: '02 / From the notebook', title: 'It starts with\na question.',
          paragraphs: ['What are we trying to make? What does it need to do? This spread is reserved for the initial brief, early sketches and the decisions behind the design.', 'Add the real constraints, a favourite sketch, and the first idea that made it off the page.'],
          illustration: 'sketch', caption: 'Room for the first sketches & wild ideas.', sticker: 'the messy middle', note: 'Sketch. Question. Try again.', tint: '#e4d8bf' },
        { kicker: '03 / At the workbench', title: 'Making it\nmake sense.',
          paragraphs: ['A place for the hands-on part: components, prototypes, and the work that happens between the first drawing and a working system.', 'Replace this note with my actual contribution, the tools I used, and a small problem that took a surprising amount of figuring out.'],
          illustration: 'hardware', caption: 'The useful kind of organised chaos.', sticker: 'work in progress', note: 'The small details are usually the interesting ones.', tint: '#d5dfda' },
        { kicker: '04 / Test, learn, repeat', title: 'A little better\neach time.',
          paragraphs: ['This spread will collect testing notes: what we expected, what actually happened, and what we changed next.', 'A good spot for a test-day photograph, an annotated graph, or a lesson I want to remember for the next build.'],
          illustration: 'circuit', caption: 'Leave room for the unexpected.', sticker: 'try it & see', note: 'Not every experiment works. Every experiment tells you something.', tint: '#d9deeb' },
        { kicker: '05 / The next lap', title: 'More than\nthe finished thing.',
          paragraphs: ['The final spread is for the people, the memories, and what I took away from it all.', 'The real story is still to be added. Until then, thanks for having a flick through my notebook. There are more little adventures back on the desk.'],
          illustration: 'car', caption: 'To be continued, one little experiment at a time.', sticker: 'on to the next', note: 'My favourite part? There is always more to learn.', tint: '#ead3c6' }
      ]
    }
  }
};
