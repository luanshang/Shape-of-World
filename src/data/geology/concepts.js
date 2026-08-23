// 知识概念数据模型 - 遵循设计方案第六节 JSON 结构
export const chapters = {
  '07-earthquake': { num: 7, name: '地震作用', tag: '高频' },
  '08-magmatism': { num: 8, name: '岩浆作用', tag: '高频' },
  '11-fluvial': { num: 11, name: '地面流水', tag: '高频' }
};

export const concepts = [
  {
    id: 'seismic-wave-discontinuity',
    chapterSlug: '07-earthquake',
    title: 'P 波与 S 波：给地球做 CT',
    oneLine: 'S 波不能穿过液态外核，因此在地球另一侧形成阴影区。',
    shapeType: 'wave-field',
    difficulty: '重点',
    tags: ['考点', '地震波', '内部圈层'],
    category: 'wave-field',
    learningGoal: [
      '区分纵波 P 波与横波 S 波',
      '理解莫霍面与古登堡面',
      '解释 S 波阴影区的成因'
    ],
    controls: [
      { id: 'source', label: '震源深度', min: 10, max: 100, default: 40, unit: 'km' },
      { id: 'velocity', label: '波速', min: 2, max: 14, default: 7, unit: 'km/s' }
    ],
    explanation: [
      'P 波是纵波，质点振动方向与传播方向平行，可在固液气中传播，速度最快。',
      'S 波是横波，质点振动垂直于传播方向，只能在固体中传播。',
      '当 S 波到达液态外核时无法通过，形成地震波阴影区。'
    ],
    conclusion: 'S 波不能通过液态外核，因此在地球背侧形成 S 波阴影区，这成为划分地核性质的关键证据。',
    related: ['moho-gutenberg', 'wave-velocity-profile', 'elastic-rebound', 'ring-of-fire']
  },
  {
    id: 'volcano-eruption',
    chapterSlug: '08-magmatism',
    title: '火山喷发：黏度与气体的较量',
    oneLine: '岩浆黏度决定气体能否逃逸，挥发分决定压力能否释放。',
    shapeType: 'volcano',
    difficulty: '重点',
    tags: ['考点', '火山', '岩浆作用'],
    category: 'volcano',
    learningGoal: [
      '识别火山机构各组成部分',
      '理解黏度与挥发分的作用',
      '区分宁静式与暴烈式喷发'
    ],
    controls: [
      { id: 'viscosity', label: '岩浆黏度', min: 5, max: 95, default: 35, unit: '' },
      { id: 'gas', label: '挥发分含量', min: 5, max: 95, default: 42, unit: '%' }
    ],
    explanation: [
      '低黏度岩浆气泡容易逃逸，形成宁静式熔岩流。',
      '高黏度岩浆困住气泡，压力积聚后瞬间释放发生爆炸。',
      '当黏度 + 挥发分超过临界点，喷发由流变爆。'
    ],
    conclusion: '高黏度 + 高挥发分 → 高压积聚 → 暴烈式喷发；低黏度 → 气泡逸出 → 宁静式熔岩流。',
    related: ['volcanic-edifice', 'lava-cooling-structure', 'bowen-series', 'pluton-occurrence']
  },
  {
    id: 'river-meander',
    chapterSlug: '11-fluvial',
    title: '河流弯道：凹岸侵蚀与凸岸堆积',
    oneLine: '弯道外侧流速高，因此凹岸侵蚀、凸岸沉积，蛇曲不断迁移。',
    shapeType: 'terrain-evolution',
    difficulty: '重点',
    tags: ['考点', '河流', '侧蚀'],
    category: 'terrain-evolution',
    learningGoal: [
      '识别凹岸与凸岸',
      '理解螺旋流驱动的侵蚀与沉积',
      '解释蛇曲迁移与牛轭湖'
    ],
    controls: [
      { id: 'velocity', label: '流速', min: 1, max: 100, default: 45, unit: '' },
      { id: 'curve', label: '弯曲程度', min: 0, max: 100, default: 50, unit: '' }
    ],
    explanation: [
      '弯道外侧水流受离心力作用，流速高、剪切应力大。',
      '凹岸侵蚀使河岸后退，凸岸沉积使边滩生长。',
      '长期作用下蛇曲不断迁移，可形成牛轭湖。'
    ],
    conclusion: '河流弯道外侧流速更高，因此凹岸侵蚀、凸岸沉积，蛇曲会不断迁移。',
    related: ['headward-erosion', 'delta-deposition', 'river-terrace', 'longitudinal-profile']
  }
];

export function getConcept(chapterSlug, slug) {
  return concepts.find((c) => c.chapterSlug === chapterSlug && c.id === slug);
}