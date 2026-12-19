export const team = [
  { id: 'solomon-aidoo', name: 'Solomon Aidoo', role: 'Founder', image: '/images/team/solomon-aidoo.jpg', founder: true },
  { id: 'abigail-sackey', name: 'Abigail Odukuwaa Sackey', role: 'Community Moderator', image: '/images/team/abigail-sackey.jpg', founder: false },
  { id: 'antaniba-marvelous', name: 'Antaniba Marvelous', role: 'Community Moderator Officer', image: '/images/team/antaniba-marvelous.jpg', founder: false },
  { id: 'blessed-anaah', name: 'Blessed Sillaniin Anaah', role: 'Graphics Designer', image: '/images/team/blessed-anaah.jpg', founder: false },
  { id: 'emmanuel-aidoo', name: 'Emmanuel Aidoo', role: 'Web Developer', image: '/images/team/emmanuel-aidoo.jpg', founder: false },
  { id: 'gideo-agli', name: 'Gideo Agli', role: 'Administrator', image: '/images/team/gideo-agli.jpg', founder: false },
  { id: 'olivia-kwamegah', name: 'Olivia Kafui Kwamegah', role: 'Social Media Lead', image: '/images/team/olivia-kwamegah.jpg', founder: false },
  { id: 'rahmatu', name: 'Rahmatu', role: 'Social Media Lead', image: '/images/team/rahmatu.jpg', founder: false },
  { id: 'theo', name: 'Theo', role: 'Verification Member', image: '/images/team/theo.jpg', founder: false },
] as const;

export const volunteerRoles = [
  { id: 'social-media', title: 'Social Media', color: 'pink', icon: 'messages', description: 'Help good opportunities reach more people. Create thoughtful posts, share useful updates, and bring our online community together.', skills: 'Storytelling · Social platforms · Engagement' },
  { id: 'graphic-design', title: 'Graphics Design', color: 'orange', icon: 'design', description: 'Make possibility look good. Create clear, welcoming graphics for our stories, social posts, and community resources.', skills: 'Visual design · Creativity · Communication' },
  { id: 'research', title: 'Research', color: 'purple', icon: 'research', description: 'Find the details that make a difference. Discover opportunities, check official sources, and help readers take an informed next step.', skills: 'Curiosity · Fact-checking · Attention to detail' },
  { id: 'writing', title: 'Writing', color: 'green', icon: 'writing', description: 'Turn information into encouragement. Write accessible opportunity summaries, helpful guides, newsletters, and stories.', skills: 'Clear writing · Editing · Empathy' },
  { id: 'web-development', title: 'Web Development', color: 'blue', icon: 'code', description: 'Build a better way to discover. Help maintain an accessible, reliable website and make the experience better for everyone.', skills: 'Web development · Accessibility · Problem-solving' },
  { id: 'community-moderation', title: 'Community Moderation', color: 'pink', icon: 'community', description: 'Make people feel at home. Support useful conversations, guide newcomers, and help keep our community welcoming and respectful.', skills: 'Listening · Organisation · Community care' },
] as const;

export function getVolunteerRole(id: string) {
  return volunteerRoles.find(role => role.id === id);
}
