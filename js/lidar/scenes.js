/* ============================================================
   scenes.js — the route and its stops.

   THE ROUTE is the outline of the moose's head, driven clockwise from
   the chin (home, Taiwan): up the left cheek, round the left antler,
   across the top, round the right antler, down the right cheek and
   back to the chin. When the loop closes the face appears on the map.

   LIDAR_ROUTE — the outline, as [x, y] with y pointing up the head.
                 (In 3D, y becomes −z, so "up the head" is forward.)

   LIDAR_SCENES — one entry per stop:
   id    — the <section id> in index.html that holds this stop's words
   at    — scroll progress (0 → 1) where the robot arrives at this stop
   pt    — which LIDAR_ROUTE point the stop sits on; 1.5 = halfway from
           point 1 to point 2 (the last stop uses
           LIDAR_ROUTE.length, i.e. back at the start: the loop closes)
   cam   — camera position relative to the robot, in world directions:
           [east, up, south]. The camera never turns with the robot —
           it keeps north up, like RViz, so tight corners don't spin it.
   look  — where the camera aims, relative to the robot, [east, up, south].
           A negative east pushes the robot right of the words panel.
   side  — 1 = this stop has an icon on the robot's right (inside the
           head), -1 = on its left (outside); 0 = none
   name  — short name: the "next" readout and the icon tooltips
   icon  — which point-cloud icon stands in the room (see icons.js)
   photo — a picture floating above the icon (optional)
   events — instead of photo: the name of a list in js/events-data.js;
           every event floats above the icon as a fanned-out polaroid
   label — what the status readout calls this stop

   Tune `at` first: the gap between two stops is how much scrolling it
   takes to drive between them. Longer drives get bigger gaps.
   ============================================================ */

var LIDAR_ROUTE = [
  [  0,   0],   //  0 chin — home
  [-24,   5],   //  1
  [-44,  20],   //  2 left cheek
  [-51,  40],   //  3
  [-46,  60],   //  4
  [-36,  76],   //  5 left antler, outer base
  [-44,  94],   //  6
  [-62, 112],   //  7 outer tine
  [-48, 114],   //  8
  [-54, 136],   //  9 middle tine
  [-40, 130],   // 10
  [-34, 156],   // 11 top tine
  [-26, 128],   // 12
  [-20, 100],   // 13
  [-16,  84],   // 14 left antler, inner base
  [  0,  87],   // 15 top of the head
  [ 16,  84],   // 16 right antler, inner base
  [ 20, 100],   // 17
  [ 26, 128],   // 18
  [ 34, 156],   // 19 top tine
  [ 40, 130],   // 20
  [ 54, 136],   // 21 middle tine
  [ 48, 114],   // 22
  [ 62, 112],   // 23 outer tine
  [ 44,  94],   // 24
  [ 36,  76],   // 25 right antler, outer base
  [ 46,  60],   // 26
  [ 51,  40],   // 27
  [ 44,  20],   // 28 right cheek
  [ 24,   5],   // 29
  [  9,   1]    // 30
];

/* Two halves, each opened by a chapter page: ON THE CLOCK (just after
   /about) leads into the work on the left cheek and left antler; OFF THE
   CLOCK at the top of the head leads into the right antler.
   `part: 'off'` switches the accent colour for that half.

   overhead — instead of cam/look: the camera rises until the whole head
              fits the screen beside the words panel (worked out in main.js) */

var LIDAR_SCENES = [
  { id: 'top',       at: 0.000, pt: 0,   cam: [10, 2.6, 0],    look: [0, 2.2, 0]   , side: 0, name: 'Start',                label: '/localizing' },
  { id: 'about',     at: 0.041, pt: 1,   cam: [0, 9, 13],    look: [0, 0.5, -7],   side: 0, name: 'About',                label: '/about' },
  { id: 'work',      at: 0.087, pt: 1.5, cam: [0, 34, 24],   look: [0, 0, -27],     side: 0, name: 'On the Clock',                                                                label: '/work' },
  { id: 'racing',    at: 0.151, pt: 2,   cam: [-3, 12, 15],  look: [-4, 0.5, -1],   side: 1, name: 'NTU DeepSpeed',        icon: 'car',          events: 'RACE_EVENTS',                          label: '/work/deepspeed' },
  { id: 'robocup',   at: 0.209, pt: 3,   cam: [-3, 12, 15],  look: [-4, 0.5, -1],   side: 1, name: 'Robo@EEE',             icon: 'r1',           photo: 'assets/img/projects/robocup.jpg',       label: '/work/robocup' },
  { id: 'industry',  at: 0.266, pt: 4,   cam: [-3, 12, 15],  look: [-4, 0.5, -1],   side: 1, name: 'Delta Electronics',    icon: 'robot',        photo: 'assets/img/projects/delta.jpg',         label: '/work/delta_vlm' },
  { id: 'embedded',  at: 0.335, pt: 6,   cam: [-3, 12, 15],  look: [-4, 0.5, -2],   side: 1, name: 'URECA · FPGA',         icon: 'chip',         photo: 'assets/img/projects/ureca-fpga.jpg',    label: '/work/fpga_ssd' },
  { id: 'vision',    at: 0.404, pt: 8,   cam: [-3, 12, 15],  look: [-4, 0.5, -2],   side: 1, name: 'Hearing Hypertension', icon: 'heart',        events: 'HH_EVENTS',                            label: '/work/heart_sounds' },
  { id: 'teaching',  at: 0.472, pt: 10,  cam: [-3, 12, 15],  look: [-5, 0.5, 0],    side: 1, name: 'Teaching',             icon: 'mortarboard',  photo: 'assets/img/projects/ros2-workshop.jpg', label: '/work/teaching' },
  { id: 'offclock',  at: 0.576, pt: 15,  cam: [0, 34, 24],   look: [0, 0, -27],     side: 0, name: 'Off the Clock',        part: 'off',                                                          label: '/life' },
  { id: 'music',     at: 0.644, pt: 17,  cam: [-3, 12, 15],  look: [-4, 0.5, -1],   side: 1, name: 'Music',                part: 'off', icon: 'note',   events: 'LIDAR_MUSIC',                    label: '/life/music' },
  { id: 'japanese',  at: 0.725, pt: 20,  cam: [-3, 12, 15],  look: [-9, 0.5, -1],   side: 1, name: 'Japanese',             part: 'off', icon: 'torii',  photo: 'assets/img/story/japanese.jpg',   label: '/life/japanese' },
  { id: 'community', at: 0.794, pt: 24,  cam: [-3, 12, 15],  look: [-9, 0.5, -1],   side: 1, name: 'Sharing',              part: 'off', icon: 'bubble', events: 'LIDAR_COMMUNITY',                label: '/life/sharing' },
  { id: 'travel',    at: 0.851, pt: 26,  overhead: true, side: 0, name: 'Travel',    part: 'off',                                                                         label: '/travel · mapping' },
  { id: 'contact',   at: 0.954, pt: 31,  overhead: true, side: 0, name: 'Contact',                                                                                        label: '/goal_pose · loop closed' }
];

/* polaroid lists for the off-the-clock stops (same fields as js/events-data.js) */
var LIDAR_MUSIC = [
  { name: 'Choir',   result: 'Crystal Children\'s Choir · NEHS student choir', images: ['assets/img/music/choir.jpg'] },
  { name: 'Violin',  result: '8+ years in string orchestras.',                     images: ['assets/img/music/violin.jpg'] },
  { name: 'Ukulele', result: 'Always packed, always singing along.',             images: ['assets/img/music/ukulele.jpg'] }
];
var LIDAR_COMMUNITY = [
  { name: 'Back in Taiwan', result: 'Talks + Instagram on studying in Singapore', images: ['assets/img/story/sharing-talk.jpg'] },
  { name: 'STSA', title: 'Singapore Taiwanese Student Association', result: 'Events so Taiwanese students feel at home', images: ['assets/img/gallery/community-2.jpg'] }
];

/* The face, drawn on the map when the loop closes. Same [x, y] as the
   route. Each stroke is an outline (ellipse / arc) or a filled dot.   */
var LIDAR_FACE = [
  { type: 'ellipse', at: [-17, 52], r: [6, 8] },            // left eye
  { type: 'dot',     at: [-15, 49], r: 3.2 },               //   pupil
  { type: 'ellipse', at: [ 17, 54], r: [6, 8] },            // right eye
  { type: 'dot',     at: [ 15, 51], r: 3.2 },               //   pupil
  { type: 'ellipse', at: [  0, 36], r: [6.5, 5] },          // nose
  { type: 'arc',     at: [  4, 34], r: 18, from: 200, to: 330 },  // smile
  { type: 'arc',     at: [-35, 31], r: 2.3, from: 0, to: 180 },   // cheek "m"
  { type: 'arc',     at: [-30.4, 31], r: 2.3, from: 0, to: 180 },
  { type: 'arc',     at: [ 31, 35], r: 2.3, from: 0, to: 180 },
  { type: 'arc',     at: [ 35.6, 35], r: 2.3, from: 0, to: 180 }
];

/* Old links (from travel.html and bookmarks) that should land on a stop. */
var LIDAR_ALIASES = {
  intro: 'about',
  engineering: 'work',
  social: 'contact'
};
