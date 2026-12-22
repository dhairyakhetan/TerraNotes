// December 2026's team (copied from November's; update it from the owner's member sheet), shown as the credits on its home page
// (NightHome.jsx, Credits.jsx) in the order they appear in each team. Fields: see src/editions/oct26/team.js. Team
// colours: the night look's.

// label: the legend and profile tag. made: what the team made; credit: the same as a sentence, shown on its members' profiles (writers also get "their articles").
export const TEAMS = {
  heads: { label: 'Heads', color: '#F4B731', made: 'keep everyone on track', credit: 'Keeps everyone on track' },
  design: { label: 'Design team', color: '#3C7BD9', made: 'made the layout and style of this website, along with its other design elements', credit: 'Made the layout and style of this website, along with its other design elements' },
  writing: { label: 'Writing team', color: '#E0263C', made: 'wrote the articles on this website', credit: 'Wrote the articles on this website' },
  insta: { label: 'Insta team', color: '#1F9254', made: 'run TerraNotes on Instagram', credit: 'Runs TerraNotes on Instagram' },
  tech: { label: 'Tech team', color: '#8A5CD6', made: 'made this website', credit: 'Made this website' },
};

// Mixed on purpose: the order sets where each face sits, so teams end up spread around the section.
export const MEMBERS = [
  { name: 'Aarav Agarwal', role: 'Head of department', team: 'heads', photo: '/team/aarav.webp', bio: 'sleeping', instagram: 'aaravagarwal2010' },
  { name: 'Sara Abedin', role: 'Writing team', team: 'writing', photo: '/team/sara.webp', bio: 'I love turning little thoughts and feelings into poetry especially when it turns into something other people can enjoy!', instagram: 'saraabe1in' },
  { name: 'Dhairya Khetan', role: 'Tech team', team: 'tech', photo: '/team/dhairya.webp', bio: 'One man army', instagram: 'dhairyakhetan', credit: 'Made this entire website alone', crown: true, badge: { img: '/badges/barca-crest.webp', text: 'born culer' } },
  { name: 'Pahal Sethi', role: 'Writing team', team: 'writing', photo: '/team/pahal.webp', bio: 'Writing, Creating, and Romanticising the little things. Mentally somewhere in New York.', instagram: 'pahalsethi' },
  { name: 'Anoushka Chandak', role: 'Design & writing team', team: ['design', 'writing'], photo: '/team/anoushka.webp', bio: 'i love yapping 😌', instagram: 'anoushka.aaaaa' },
  { name: 'Hiya Khara', role: 'Head of department', team: 'heads', photo: '/team/hiya.webp', bio: 'I live on Starbucks ;)', instagram: 'hiyakhara' },
  { name: 'Ahel Sarkar', role: 'Writing team', team: 'writing', photo: '/team/ahel.webp', bio: 'Find me a new fandom to get into, and I will bring to you a thesis on it. Also some poems and stuff.', instagram: 'ahelsarkar' },
  { name: 'Priyam Agarwal', role: 'Tech team', team: 'tech', photo: '/team/priyam.webp', flip: '/team/priyam-flip.webp', bio: 'Hey, I’m Priyam! I’m into tech, maths, and quant finance, and I like messing around with new ideas and building random stuff. Mostly just curious and figuring things out as I go :)', instagram: 'priyamagarwal3', badge: { img: '/badges/barca-crest.webp', text: 'born culer' } },
  { name: 'Dhriti Agarwal', role: 'Writing team', team: 'writing', photo: '/team/dhriti.webp', bio: "I'm a student of class 11 flowing through life and accounts!!", instagram: 'wtf__dhriti' },
  { name: 'Divya Rathi', role: 'Head of Writing', team: 'writing', photo: '/team/divya.webp', bio: 'probably drinking coffee or already five cups in.', instagram: '' },
  { name: 'Diti Shah', role: 'Writing team', team: 'writing', photo: '/team/diti.webp', bio: 'Hii…this is Diti Shah', instagram: '_ditishah' },
  { name: 'Priyadarshini Hazra', role: 'Writing team', team: 'writing', photo: '/team/priyadarshini.webp', bio: 'Writing things I’d want to read myself.', instagram: 'pr1yadxrshini_' },
  { name: 'Rishavi Banerjee', role: 'Writing team', team: 'writing', photo: '/team/rishavi.webp', bio: 'Writer at heart, storyteller by nature, finding meaning in every word', instagram: 'the_awful_moon' },
  { name: 'Harshita Chandnani', role: 'Design team', team: 'design', photo: '/team/harshita.webp', bio: 'Love to experiment and experience new things', instagram: 'just.harshii' },
  { name: 'Alisha Ahmed', role: 'Design team', team: 'design', photo: '/team/alisha.webp', bio: 'visuals made with love, caffeine & an unhealthy obsession with making things look cool. ★', instagram: 'al.cvre' },
  { name: 'Diya Choudhury', role: 'Design team', team: 'design', photo: '/team/diya.webp', bio: 'hungry for life', instagram: 'di.iiyy' },
  { name: 'Dhwani Sethia', role: 'Insta team', team: 'insta', photo: '', bio: '', instagram: '' },
  { name: 'Manya Chhabra', role: 'Insta & design team', team: ['insta', 'design'], photo: '/team/manya.webp', bio: 'a little bit of everything', instagram: 'Manya.831' },
];
