"use strict";
// Задание 5: Бинарное дерево поиска на TypeScript
// Используются настройки strict и noImplicitAny
// Избегаем as и non-null assertion (!)
// Вспомогательная функция для создания узла
function createNode(value) {
    return { value, left: null, right: null };
}
// Класс бинарного дерева поиска
class BinarySearchTree {
    // Функция сравнения нужна для универсальной работы с любым типом T
    constructor(compareFn) {
        this.root = null;
        this.compareFn = compareFn;
    }
    // ===== ВСТАВКА =====
    insert(value) {
        this.root = this.insertNode(this.root, value);
    }
    insertNode(node, value) {
        if (node === null) {
            return createNode(value);
        }
        const cmp = this.compareFn(value, node.value);
        if (cmp < 0) {
            node.left = this.insertNode(node.left, value);
        }
        else if (cmp > 0) {
            node.right = this.insertNode(node.right, value);
        }
        // Если cmp === 0 — дубликат, не вставляем
        return node;
    }
    // ===== ПОИСК =====
    search(value) {
        return this.searchNode(this.root, value);
    }
    searchNode(node, value) {
        if (node === null)
            return false;
        const cmp = this.compareFn(value, node.value);
        if (cmp === 0)
            return true;
        if (cmp < 0)
            return this.searchNode(node.left, value);
        return this.searchNode(node.right, value);
    }
    // ===== УДАЛЕНИЕ =====
    delete(value) {
        this.root = this.deleteNode(this.root, value);
    }
    deleteNode(node, value) {
        if (node === null)
            return null;
        const cmp = this.compareFn(value, node.value);
        if (cmp < 0) {
            node.left = this.deleteNode(node.left, value);
        }
        else if (cmp > 0) {
            node.right = this.deleteNode(node.right, value);
        }
        else {
            // Нашли узел — удаляем
            if (node.left === null)
                return node.right;
            if (node.right === null)
                return node.left;
            // Два потомка: заменяем минимальным из правого поддерева
            const minNode = this.findMin(node.right);
            node.value = minNode.value;
            node.right = this.deleteNode(node.right, minNode.value);
        }
        return node;
    }
    findMin(node) {
        let current = node;
        while (current.left !== null) {
            current = current.left;
        }
        return current;
    }
    // ===== ИЗМЕНЕНИЕ (замена значения) =====
    update(oldValue, newValue) {
        if (!this.search(oldValue))
            return false;
        this.delete(oldValue);
        this.insert(newValue);
        return true;
    }
    // ===== ВЫСОТА ДЕРЕВА =====
    height() {
        return this.calcHeight(this.root);
    }
    calcHeight(node) {
        if (node === null)
            return 0;
        const leftHeight = this.calcHeight(node.left);
        const rightHeight = this.calcHeight(node.right);
        return 1 + Math.max(leftHeight, rightHeight);
    }
    // ===== ОБХОД IN-ORDER (для отображения) =====
    inOrder() {
        const result = [];
        this.inOrderTraversal(this.root, result);
        return result;
    }
    inOrderTraversal(node, result) {
        if (node === null)
            return;
        this.inOrderTraversal(node.left, result);
        result.push(node.value);
        this.inOrderTraversal(node.right, result);
    }
}
// ===== ПРИМЕР ИСПОЛЬЗОВАНИЯ =====
const bst = new BinarySearchTree((a, b) => a - b);
// Вставка
bst.insert(10);
bst.insert(5);
bst.insert(15);
bst.insert(3);
bst.insert(7);
bst.insert(12);
bst.insert(20);
console.log("Дерево (in-order):", bst.inOrder()); // [3, 5, 7, 10, 12, 15, 20]
console.log("Высота дерева:", bst.height()); // 3
// Поиск
console.log("Поиск 7:", bst.search(7)); // true
console.log("Поиск 99:", bst.search(99)); // false
// Изменение
bst.update(7, 8);
console.log("После замены 7 → 8:", bst.inOrder()); // [3, 5, 8, 10, 12, 15, 20]
// Удаление
bst.delete(10);
console.log("После удаления 10:", bst.inOrder()); // [3, 5, 8, 12, 15, 20]
console.log("Высота после удаления:", bst.height()); // 3
