// bun test src/problems/17-tree-select/test/tree-select.test.ts

import type { left0 } from '@course/styles'

type TSelectStatus = 'v' | ' ' | 'o'

const SELECTED: TSelectStatus = 'v'
const NOT_SELECTED: TSelectStatus = ' '
const PARTIAL: TSelectStatus = 'o'

// Step 0: Implement TreeNode methods
class TreeNode {
  children: TreeNode[] = []
  status: TSelectStatus = NOT_SELECTED

  constructor(
    public name: string,
    public parent: TreeNode | null = null,
  ) {}

  addChild(node: TreeNode) {
    node.parent = this
    this.children.push(node)
  }

  updateStatus() {
    const noneSelected = this.children.every((child) => child.status === NOT_SELECTED)
    const allSelected = this.children.every((child) => child.status === SELECTED)
    if (noneSelected) {
      this.status = NOT_SELECTED
    } else if (allSelected) {
      this.status = SELECTED
    } else {
      this.status = PARTIAL
    }
  }

  toggleSelected() {
    if (this.status === SELECTED) {
      this.status = NOT_SELECTED
    } else {
      this.status = SELECTED
    }
  }

  toString(level: number = -1): string {
    const dots = Math.max(0, level)
    const root = level === -1 ? '' : `${'.'.repeat(dots)}[${this.status}]${this.name}\n`
    return root.concat(this.children.map((n) => n.toString(level + 1)).join(''))
  }
}

// [[a/b/d], [a/b/c], [b/e]]

// Step 1: Implement createTree
function createTree(paths: string[]): [TreeNode, Map<string, TreeNode>] {
  const root: TreeNode = new TreeNode('root', null)
  const store = new Map<string, TreeNode>()
  let current = root
  for (const path of paths) {
    const nodes = path.split('/')
    current = root

    for (const token of nodes) {
      const node = store.get(token) ?? new TreeNode(token, current)

      if (!store.has(token)) {
        current.addChild(node)
        store.set(token, node)
      }
      current = node
    }
  }

  return [root as TreeNode, store]
}
//   - Create a root TreeNode and a Map<string, TreeNode> store
//   - For each path, split by '/' into tokens
//   - For each token, check if it exists in the store; if not, create a new TreeNode and addChild to parent
//   - Return [root, store]

// Step 2: Implement bubble
function* bubble(node: TreeNode): Iterable<TreeNode> {
  if (node.parent) {
    yield node.parent
    yield* bubble(node.parent)
  }
}

// Step 3: Implement propagate
function* propagate(node: TreeNode): Iterable<TreeNode> {
  for (const child of node.children) {
    yield child
    yield* propagate(child)
  }
}
// Step 4: Implement renderTreeSelect
//   - Call createTree to build the tree
//   - For each click: toggle the clicked node's status, propagate to descendants, bubble up to update ancestors
//   - Return root.toString()

export const renderTreeSelect = (paths: string[], clicks: string[]): string => {
  const [root, store] = createTree(paths)

  for (const click of clicks) {
    const node = store.get(click)
    if (node) {
      node.toggleSelected()
      for (const childNode of propagate(node)) {
        childNode.toggleSelected()
      }
      if (node.parent) {
        for (const parentNode of bubble(node)) {
          parentNode.updateStatus()
        }
      }
    }
  }
  return root.toString()
}

// --- Examples ---
// Uncomment to test your implementation:
// Example 1: Basic tree rendering (no clicks)
// const paths1 = ['fruits/apple', 'fruits/banana', 'vegetables/carrot']
// console.log(renderTreeSelect(paths1, []))
// Expected output:
// [ ]fruits
// .[ ]apple
// .[ ]banana
// [ ]vegetables
// .[ ]carrot

// Example 2: Select a leaf node → parent becomes partial
// console.log(renderTreeSelect(['fruits/apple', 'fruits/banana'], ['apple']))
// Expected output:
// [o]fruits
// .[v]apple
// .[ ]banana

// Example 3: Select all children → parent becomes selected
// console.log(renderTreeSelect(['fruits/apple', 'fruits/banana'], ['apple', 'banana']))
// Expected output:
// [v]fruits
// .[v]apple
// .[v]banana

// Example 4: Select parent → all children become selected, then deselect one child
// console.log(renderTreeSelect(['a/b', 'a/c'], ['a', 'b']))
// Expected output:
// [o]a
// .[ ]b
// .[v]c
