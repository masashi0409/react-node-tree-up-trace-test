import { treeData } from './TreeData';
import { AntTreeDepSecSelectResultState } from './NodeTreeTraceUpHierarchy';
import { traceUpHierarchy } from './NodeTreeTraceUpHierarchy';


// whileループを使わないテストコード
describe('traceUpHierarchy (手動テスト)', () => {

  // 各テストケース実行前にresultオブジェクトを初期化
  let result: AntTreeDepSecSelectResultState;
  beforeEach(() => {
    result = {};
  });

  // パターン1: 4階層（事業本部 -> 事業部 -> 部 -> 課）
  test('should correctly trace up the hierarchy for node 1_sec', () => {
    const node = treeData.find(n => n.id === '1_sec');
    if (!node) throw new Error('Node not found');

    traceUpHierarchy(result, node);

    const depNode = treeData.find(n => n.id === '1_dep');
    const divNode = treeData.find(n => n.id === '1_div');
    const ctrNode = treeData.find(n => n.id === '1_ctr');

    // 課
    expect(result.sec).toEqual({
      id: node.id,
      name: node.title,
      category: node.category,
    });
    // 部
    expect(result.dep).toEqual({
      id: depNode?.id,
      name: depNode?.title,
      category: depNode?.category,
    });
    // 事業部
    expect(result.div).toEqual({
      id: divNode?.id,
      name: divNode?.title,
      category: divNode?.category,
    });
    // 事業本部
    expect(result.ctr).toEqual({
      id: ctrNode?.id,
      name: ctrNode?.title,
      category: ctrNode?.category,
    });
  });

  // パターン2: 3階層（事業本部 -> 事業部 -> 課）
  test('should correctly trace up the hierarchy for node 2_sec', () => {
    const node = treeData.find(n => n.id === '2_sec');
    if (!node) throw new Error('Node not found');

    traceUpHierarchy(result, node);

    const divNode = treeData.find(n => n.id === '2_div');
    const ctrNode = treeData.find(n => n.id === '2_ctr');

    // 課
    expect(result.sec).toEqual({
      id: node.id,
      name: node.title,
      category: node.category,
    });
    // 事業部
    expect(result.div).toEqual({
      id: divNode?.id,
      name: divNode?.title,
      category: divNode?.category,
    });
    // 事業本部
    expect(result.ctr).toEqual({
      id: ctrNode?.id,
      name: ctrNode?.title,
      category: ctrNode?.category,
    });
    // 部（存在しないのでundefinedであることを確認）
    expect(result.dep).toBeUndefined();
  });

  // パターン3: 2階層（事業本部 -> 課）
  test('should correctly trace up the hierarchy for node 4_sec', () => {
    const node = treeData.find(n => n.id === '4_sec');
    if (!node) throw new Error('Node not found');

    traceUpHierarchy(result, node);

    const ctrNode = treeData.find(n => n.id === '4_ctr');

    // 課
    expect(result.sec).toEqual({
      id: node.id,
      name: node.title,
      category: node.category,
    });
    // 事業本部
    expect(result.ctr).toEqual({
      id: ctrNode?.id,
      name: ctrNode?.title,
      category: ctrNode?.category,
    });
    // 事業部と部（存在しないのでundefinedであることを確認）
    expect(result.div).toBeUndefined();
    expect(result.dep).toBeUndefined();
  });
});
