export async function getProfile() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/profile`, { cache: 'no-store' });
    if (!res.ok) throw new Error('profile fetch failed');
    return res.json();
  } catch {
    return {
      name: 'Shadrack',
      title: 'PCB Design Engineer / Electronics Engineer',
      intro:
        'I design reliable, production-ready PCB systems and embedded products for connected devices, industrial electronics, and innovative hardware startups.',
      bio: 'Electronics engineer focused on robust hardware architecture and clean PCB implementation.',
      journey: 'From prototyping circuits to building multi-layer boards and testing embedded firmware.',
      passion: 'I enjoy combining PCB design, embedded systems, and IoT to solve practical engineering problems.',
      skills: {
        hardware: ['PCB Layout Design', 'Schematic Design', 'Multilayer PCB', 'Analog Circuit Design', 'Digital Electronics'],
        tools: ['KiCad', 'Altium Designer', 'EasyEDA', 'Proteus', 'MATLAB', 'LTspice'],
        technologies: ['ESP32', 'STM32', 'Arduino', 'IoT Systems', 'Wireless Communication'],
      },
      contact: {},
    };
  }
}

export async function getProjects() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/projects`, { cache: 'no-store' });
    if (!res.ok) throw new Error('projects fetch failed');
    return res.json();
  } catch {
    return [
      { title: 'Wireless Volume Controller (ESP32)', description: 'Gesture-based wireless audio control.', tools: ['ESP32', 'KiCad'] },
      { title: 'LED Lucky Draw Game', description: 'Interactive LED game board with microcontroller logic.', tools: ['Arduino', 'EasyEDA'] },
    ];
  }
}
