// DataLoader: Fetches all JSON data files from public/data/

export async function loadAllData() {
  try {
    const [profile, about, projects, experiences, education, research, rekamJejak] = await Promise.all([
      fetch('public/data/profile.json').then(r => r.json()),
      fetch('public/data/about.json').then(r => r.json()),
      fetch('public/data/projects.json').then(r => r.json()),
      fetch('public/data/experiences.json').then(r => r.json()),
      fetch('public/data/education.json').then(r => r.json()),
      fetch('public/data/research.json').then(r => r.json()),
      fetch('public/data/rekam-jejak.json').then(r => r.json())
    ]);

    return { profile, about, projects, experiences, education, research, rekamJejak };
  } catch (error) {
    console.error('Failed to load portfolio data:', error);
    return null;
  }
}
