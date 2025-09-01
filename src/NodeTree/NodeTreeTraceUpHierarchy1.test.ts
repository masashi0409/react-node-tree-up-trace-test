// import { treeData } from './TreeData'; は、jest.config.jsでpath指定することで不要
import { AntTreeDepSecSelectResultState } from './NodeTreeTraceUpHierarchy'; // テスト対象の型をインポート
import { treeData } from './TreeData'; // テストデータ
import { traceUpHierarchy } from './NodeTreeTraceUpHierarchy'; // テスト対象関数

describe('traceUpHierarchy', () => {

  // 各テストケース実行前にresultオブジェクトを初期化
  let result: AntTreeDepSecSelectResultState;
  beforeEach(() => {
    result = {};
  });

  // 全パターンを網羅するテスト
  treeData.forEach(node => {
    test(`should correctly trace up the hierarchy for node ${node.id} (${node.title})`, () => {
      // テストの実行
      traceUpHierarchy(result, node);

      // 各ノードの検証
      let currentNode: typeof node | undefined = node;
      while (currentNode) {
        // 現在のノードのcategoryをキーに、resultオブジェクト内にデータが存在するか確認
        switch (currentNode.category) {
          case '事業本部':
            expect(result.ctr).toEqual({
              id: currentNode.id,
              name: currentNode.title,
              category: currentNode.category,
            });
            break;
          case '事業部':
            expect(result.div).toEqual({
              id: currentNode.id,
              name: currentNode.title,
              category: currentNode.category,
            });
            break;
          case '部':
            expect(result.dep).toEqual({
              id: currentNode.id,
              name: currentNode.title,
              category: currentNode.category,
            });
            break;
          case '課':
            expect(result.sec).toEqual({
              id: currentNode.id,
              name: currentNode.title,
              category: currentNode.category,
            });
            break;
        }

        // 次のノード（親ノード）を取得
        const parentId = currentNode.pId;
        currentNode = treeData.find(n => n.id === parentId);
      }
    });
  });

  // 特別なケースの検証
  test('should handle a top-level node with an empty pid correctly', () => {
    const topNode = treeData.find(n => n.pid === '');
    if (topNode) {
      traceUpHierarchy(result, topNode);
      expect(result.ctr).toEqual({
        id: topNode.id,
        name: topNode.title,
        category: topNode.category,
      });
      // 親が存在しないため、他のプロパティはundefinedのままであることを確認
      expect(result.div).toBeUndefined();
      expect(result.dep).toBeUndefined();
      expect(result.sec).toBeUndefined();
    }
  });

  test('should correctly handle a deep-nested node', () => {
    const deepNode = treeData.find(n => n.id === '1_sec');
    if (deepNode) {
      traceUpHierarchy(result, deepNode);
      expect(result.sec).toBeDefined();
      expect(result.dep).toBeDefined();
      expect(result.div).toBeDefined();
      expect(result.ctr).toBeDefined();
    }
  });
});