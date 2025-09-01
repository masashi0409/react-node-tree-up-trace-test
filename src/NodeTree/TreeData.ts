interface TreeNodeSimpleMode {
  id: string;
  pId: string;
  title: string;
  category: string;
}

export const treeData: TreeNodeSimpleMode[] = [
  { id: '1_ctr', title: 'パターン1の事業本部', category: '事業本部', pId: '' },
  { id: '1_div', title: 'パターン1の事業部', category: '事業部', pId: '1_ctr' },
  { id: '1_dep', title: 'パターン1の部', category: '部', pId: '1_div' },
  { id: '1_sec', title: 'パターン1の課', category: '課', pId: '1_dep' },
  { id: '2_ctr', title: 'パターン2の事業本部', category: '事業本部', pId: '' },
  { id: '2_div', title: 'パターン2の事業部', category: '事業部', pId: '2_ctr' },
  { id: '2_sec', title: 'パターン2の課', category: '課', pId: '2_div' },
  { id: '3_ctr', title: 'パターン3の事業本部', category: '事業本部', pId: '' },
  { id: '3_dep', title: 'パターン3の部', category: '部', pId: '3_ctr' },
  { id: '3_sec', title: 'パターン3の課', category: '課', pId: '3_dep' },
  { id: '4_ctr', title: 'パターン4の事業本部', category: '事業本部', pId: '' },
  { id: '4_sec', title: 'パターン4の課', category: '課', pId: '4_ctr' },
  { id: '5_div', title: 'パターン5の事業部', category: '事業部', pId: '' },
  { id: '5_dep', title: 'パターン5の部', category: '部', pId: '5_div' },
  { id: '5_sec', title: 'パターン5の課', category: '課', pId: '5_dep' },
  { id: '6_div', title: 'パターン6の事業部', category: '事業部', pId: '' },
  { id: '6_sec', title: 'パターン6の課', category: '課', pId: '6_div' },
  { id: '7_dep', title: 'パターン7の部', category: '部', pId: '' },
  { id: '7_sec', title: 'パターン7の課', category: '課', pId: '7_dep' },
  { id: '8_sec', title: 'パターン8の課', category: '課', pId: '' },
  { id: '9_ctr', title: 'パターン9の事業本部', category: '事業本部', pId: '' },
  { id: '9_div', title: 'パターン9の事業部', category: '事業部', pId: '9_ctr' },
  { id: '9_dep', title: 'パターン9の部', category: '部', pId: '9_div' },
  { id: '10_ctr', title: 'パターン10の事業本部', category: '事業本部', pId: '' },
  { id: '10_dep', title: 'パターン10の部', category: '部', pId: '10_ctr' },
  { id: '11_div', title: 'パターン11の事業部', category: '事業部', pId: '' },
  { id: '11_dep', title: 'パターン11の部', category: '部', pId: '11_div' },
  { id: '12_dep', title: 'パターン12の部', category: '部', pId: '' },
  { id: '12_sec', title: 'パターン12の課', category: '課', pId: '12_dep' },
  { id: '13_ctr', title: 'パターン13の事業本部', category: '事業本部', pId: '' },
  { id: '13_div', title: 'パターン13の事業部', category: '事業部', pId: '13_ctr' },
  { id: '14_div', title: 'パターン14の事業部', category: '事業部', pId: '' },
  { id: '15_ctr', title: 'パターン15の事業本部', category: '事業本部', pId: '' },
];