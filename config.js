/* Everything you will want to change lives in this file. */
window.UE = {
  headline: 'Engineering, unsupervised.',
  subline: 'A YouTube channel. Trained on our own mistakes.',

  // Your YouTube channel link. While empty, the "visit channel" button is hidden.
  channelUrl: 'https://www.youtube.com/@unsupervisedengineers',

  // 'samples' = the crystal sounds from portals-v2.html
  // 'synth'   = similar sounds generated in code (no audio files loaded)
  crystalSound: 'samples',

  // Portals. url = YouTube link. thumb = image shown inside the portal (put it in assets/thumbs/).
  portals: [
    { type: 'video', label: 'EPISODE 01', title: 'Unsupervised Engineers are here!', url: 'https://youtu.be/Nf_8WZR0Hes', thumb: 'Nf_8WZR0Hes.jpg' },
    { type: 'video', label: 'EPISODE 02', title: 'We Tried To Build The Most Satisfying Website In 2 Hours!', url: 'https://youtu.be/07vhJxMrAZo', thumb: '07vhJxMrAZo.jpg' },
    { type: 'crew',  label: 'CREW BAY',   title: 'Crew Bay',   thumb: '' },
    { type: 'lab',   label: 'THE LAB',    title: 'The Lab',    thumb: 'lab.jpg' }
  ],

  // Crew. image = file in assets/crew/ (a PNG with a transparent background looks best).
  // layerMode: 0 = cut-out PNG, 1 = soft mask for normal photos, 2 = photo on a dark background.
  // A social with a url opens that link. Without one, clicking copies the handle.
  crew: [
    { name: 'AINESH', role: 'SYSTEMS // 01', image: 'ainesh.png', layerMode: 0, rimTint: [188, 138, 108], socials: [
      { label: 'IG', handle: '@ainesh' }, { label: 'YT', handle: 'Our channel', url: 'https://www.youtube.com/@unsupervisedengineers' }, { label: 'GH', handle: 'ainesh-dev' }, { label: 'X', handle: '@ainesh' } ] },
    { name: 'ABHINAV', role: 'CREW // 02', image: 'abhinav.png', layerMode: 0, rimTint: [130, 165, 190], socials: [
      { label: 'YT', handle: 'Our channel', url: 'https://www.youtube.com/@unsupervisedengineers' } ] },
    { name: 'PRATIK', role: 'CREW // 03', image: 'pratik.png', layerMode: 0, rimTint: [176, 152, 120], socials: [
      { label: 'YT', handle: 'Our channel', url: 'https://www.youtube.com/@unsupervisedengineers' } ] },
    { name: 'SAHIL', role: 'CREW // 04', image: 'sahil.png', layerMode: 0, rimTint: [152, 132, 178], socials: [
      { label: 'YT', handle: 'Our channel', url: 'https://www.youtube.com/@unsupervisedengineers' } ] }
  ]
};
