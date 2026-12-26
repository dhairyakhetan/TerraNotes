// September 2026's photo wall (its home page) and its "See every photo" viewer, in order (there are 5 spots).
//   photo: put the picture in public/editions/<edition id>/photos/ and write its path, e.g. '/editions/sep26/photos/terrace.jpg'
//   tint:  colour shown in its place until there is a photo
// Leave caption '' and the design's placeholder shows instead; with no place, the viewer just says "Highlight 01".

export const PHOTOS = [
  { photo: '/editions/sep26/photos/notes-wall.webp', caption: 'every note has a story', place: '', tint: '#6F8468' },
  { photo: '/editions/sep26/photos/mist.jpg', caption: 'the pines, tucked into clouds', place: '', tint: '#5E7F8C' },
  { photo: '/editions/sep26/photos/sea.webp', caption: 'a lone ship chasing sunset', place: '', tint: '#A7765A' },
  { photo: '/editions/sep26/photos/sunset-steps.jpeg', caption: 'one last light on the steps', place: '', tint: '#8A8F6A' },
  { photo: '/editions/sep26/photos/flyover-storm.jpg', caption: 'rain about to win', place: '', tint: '#4F6B78' },
];
