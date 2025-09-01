import { treeData } from './TreeData';

export interface OrganizationState {
  id: string;
  name: string;
  category: string;
}

export interface AntTreeDepSecSelectResultState {
  ctr?: OrganizationState;
  div?: OrganizationState;
  dep?: OrganizationState;
  sec?: OrganizationState;
}

export interface TreeNodeSimpleMode {
  id: string;
  pId: string;
  title: string;
  category: string;
}

/**
 * 指定されたキーに対応するノード情報を結果オブジェクトにセットする。
 * @param result - 結果を格納するオブジェクト
 * @param node - 対象のノード情報
 */
const setNodeToResult = (
  result: AntTreeDepSecSelectResultState,
  node: TreeNodeSimpleMode
) => {
  // categoryによるresultのkeyのmap
  const categoryToKeyMap: { [key: string]: keyof AntTreeDepSecSelectResultState } = {
    '事業本部': 'ctr',
    '事業部': 'div',
    '部': 'dep',
    '課': 'sec',
  };

  const key = categoryToKeyMap[node.category];

  if (node) {
    result[key] = {
      id: node.id,
      name: node.title,
      category: node.category,
    };
  }
};

/**
 * 結果をセットしながら階層を辿る
 * 現在のノードを結果に追加し、親ノードが存在する場合は再帰的に処理する
 *
 * @param result - 階層構造の結果を格納するオブジェクト
 * @param node -現在処理中のノード
 */
export const traceUpHierarchy = (
  result: AntTreeDepSecSelectResultState,
  node: TreeNodeSimpleMode
) => {
  // 現在のノードを結果に追加
  setNodeToResult(result, node);

  // 親ノードを取得
  const parentNode = treeData.find(n => n.id === node.pId);

  // 親ノードが存在する場合は再帰的に処理
  if (parentNode) {
    traceUpHierarchy(result, parentNode);
  }
};

