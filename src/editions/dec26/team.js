// December 2026's team (from the owner's member sheet, December), shown in "Meet the team" on
// its home page (dec26/Team.jsx). Fields: see src/editions/oct26/team.js, plus title: (optional) shown in place of their role in
// the profile (the tags show no role, only the photo and name), and credits: (optional) one line per team they did the work of, in
// that team's colour, in place of their team's credit, and site: (optional) their own website's address, without https://, a
// link under their bio. Team colours: five clearly
// different ones (gold, red, royal blue, lilac, mint), the only warm colours in the winter look.

// label: the legend and profile tag. made: what the team made; credit: the same as a sentence, shown on its members' profiles (writers also get "their articles").
export const TEAMS = {
  heads: { label: 'Heads', color: '#F2B53C', made: 'keep everyone on track', credit: 'Keeps everyone on track' },
  design: { label: 'Design team', color: '#E5484D', made: 'made the layout and style of this website, along with its other design elements', credit: 'Made the layout and style of this website, along with its other design elements' },
  writing: { label: 'Writing team', color: '#1F4FC9', made: 'wrote the articles on this website', credit: 'Wrote the articles on this website' },
  insta: { label: 'Insta team', color: '#B78BF0', made: 'run TerraNotes on Instagram', credit: 'Runs TerraNotes on Instagram' },
  tech: { label: 'Tech team', color: '#2FBF9F', made: 'made this website', credit: 'Made this website' },
};

// Mixed on purpose: the order sets where each face sits, so teams end up spread around the section.
export const MEMBERS = [
  { name: 'Aarav Agarwal', role: 'Head of department', team: 'heads', photo: '/team/aarav.webp', bio: 'sleeping', instagram: 'aaravagarwal2010' },
  { name: 'Sara Abedin', role: 'Writing team', team: 'writing', photo: '/team/sara.webp', bio: 'I love turning little thoughts and feelings into poetry especially when it turns into something other people can enjoy!', instagram: 'saraabe1in' },
  { name: 'Dhairya Khetan', role: 'Tech team', title: 'Head of Tech', team: 'tech', photo: '/team/dhairya.webp', flip: '/team/dhairya-flip.webp', bio: 'One man army', site: 'dhairyakhetan.vercel.app', instagram: 'dhairyakhetan', credits: { design: 'Designed the entire page alone', tech: 'Made this entire page alone', writing: 'Wrote all the articles alone' }, crown: true, badge: { img: '/badges/barca-crest.webp', text: 'born culer' } },
  { name: 'Pahal Sethi', role: 'Writing team', team: 'writing', photo: '/team/pahal.webp', bio: 'Writing, Creating, and Romanticising the little things. Mentally somewhere in New York.', instagram: 'pahalsethi' },
  { name: 'Aarushi Gupta', role: 'Tech team', team: 'tech', photo: '/team/aarushi.webp', bio: 'Just winging life with questionable decisions and great vibes.', instagram: 'aarushihihi._' },
  { name: 'Ahel Sarkar', role: 'Writing team', team: 'writing', photo: '/team/ahel.webp', bio: 'Find me a new fandom to get into, and I will bring to you a thesis on it. Also some poems and stuff.', instagram: 'ahelsarkar' },
  { name: 'Priyam Agarwal', role: 'Tech team', team: 'tech', photo: '/team/priyam.webp', bio: 'Hey, I’m Priyam! I’m into tech, maths, and quant finance, and I like messing around with new ideas and building random stuff. Mostly just curious and figuring things out as I go :)', instagram: 'priyamagarwal3', badge: { img: '/badges/barca-crest.webp', text: 'born culer' } },
  { name: 'Dhriti Agarwal', role: 'Writing team', team: 'writing', photo: '/team/dhriti.webp', bio: "I'm a student of class 11 flowing through life and accounts!!", instagram: 'wtf__dhriti' },
  { name: 'Khushi Shah', role: 'Tech team', team: 'tech', photo: '/team/khushi.webp', bio: "god's plan broo", instagram: 'khxshi_txt' },
  { name: 'Divya Rathi', role: 'Writing team', title: 'Head of Writing', team: 'writing', photo: '/team/divya.webp', bio: 'probably drinking coffee or already five cups in.', instagram: '' },
  { name: 'Diti Shah', role: 'Writing team', team: 'writing', photo: '/team/diti.webp', bio: 'Hii…this is Diti Shah', instagram: '_ditishah' },
  { name: 'Priyadarshini Hazra', role: 'Writing team', team: 'writing', photo: '/team/priyadarshini.webp', bio: 'Writing things I’d want to read myself.', instagram: 'pr1yadxrshini_' },
  { name: 'Rishavi Banerjee', role: 'Writing team', team: 'writing', photo: '/team/rishavi.webp', bio: 'Writer at heart, storyteller by nature, finding meaning in every word', instagram: 'the_awful_moon' },
  { name: 'Aman Pansari', role: 'Tech team', team: 'tech', photo: '/team/aman.webp', bio: "Hey i'm Aman 😎", instagram: 'aman_pnsri' },
  { name: 'Harshita Chandnani', role: 'Design team', team: 'design', photo: '/team/harshita.webp', bio: 'Love to experiment and experience new things', instagram: 'just.harshii' },
  { name: 'Alisha Ahmed', role: 'Design team', title: 'Head of Design', team: 'design', photo: '/team/alisha.webp', bio: 'visuals made with love, caffeine & an unhealthy obsession with making things look cool. ★', instagram: 'al.cvre' },
  { name: 'Diya Choudhury', role: 'Design team', team: 'design', photo: '/team/diya.webp', bio: 'hungry for life', instagram: 'di.iiyy' },
  { name: 'Ashmit Giri', role: 'Tech team', team: 'tech', photo: '/team/ashmit.webp', bio: 'Zoned out', instagram: 'ashhh.wxy' },
  { name: 'Dhwani Sethia', role: 'Insta team', team: 'insta', photo: '/team/dhwani.webp', bio: 'i basically edit to see smiles on peoples faces🫶🏻', instagram: 'dhwani.sethia' },
  { name: 'Manya Chhabra', role: 'Insta team', team: 'insta', photo: '/team/manya.webp', bio: 'a little bit of everything', instagram: 'Manya.831' },
];
