# js-data-structures

Une librairie moderne, performante et typée de structures de données en TypeScript.

---

## 🚀 Vision

Ce projet a pour objectif de fournir des implémentations **propres, optimisées et robustes** des structures de données fondamentales et avancées pour les développeurs JavaScript / TypeScript.

La librairie met l’accent sur :

- ⚡ Performance (O(1) quand c’est possible)
- 🧠 Rigueur algorithmique
- 🔒 Typage fort avec TypeScript
- 📦 API claire et maintenable
- 📚 Documentation de qualité

---

## 📦 Installation

```bash
npm install js-data-structures
```

---

## ⚡ Exemple rapide

```ts
import { Stack } from "js-data-structures";

const stack = new Stack<number>();

stack.push(1);
stack.push(2);

console.log(stack.pop()); // 2
```

---

## 🧱 Roadmap du projet

La librairie est construite progressivement avec une approche orientée qualité et performance.

---

### 🔹 Phase 1 — MVP (première version npm)

Structures principales :

- LinkedList simple
- Stack
- Queue

🎯 Objectif :
Fournir une base solide, propre et prête à être utilisée.

---

### 🔹 Phase 2 - Enrichissement phase

- HashMap
- Heap (MinHeap / MaxHeap)

---

### 🔹 Phase 3 - Dequeue

- LinkedList double
- Dequeue array based
- Dequeue double Linked List based

---

### 🔹 Phase 4 — Structures avancées

- Binary Search Tree (BST)
- Trie (arbre de préfixes)
- Priority Queue
- Graph (liste d’adjacence)

Algorithmes :

- BFS (parcours en largeur)
- DFS (parcours en profondeur)

🎯 Objectif :
Permettre des cas d’usage algorithmiques plus avancés.

---

### 🔹 Phase 5 — Systèmes avancés

- LRU Cache
- Union-Find (Disjoint Set)
- Inverted Index (base de moteur de recherche)

🎯 Objectif :
Introduire des structures utilisées en backend et systèmes réels.

---

### 🔹 Phase 6 — Niveau expert

- Bloom Filter
- Segment Tree
- Merkle Tree

🎯 Objectif :
Explorer des concepts avancés liés à la performance et aux systèmes distribués.

---

## 🧠 Principes de conception

### 1. Performance avant tout

Les tableaux JavaScript peuvent cacher des coûts en O(n) (`shift`, `unshift`).

Cette librairie évite ces pièges grâce à :

- indexation manuelle
- structures optimisées
- gestion mémoire efficace

---

### 2. Typage fort (TypeScript)

Toutes les structures utilisent les génériques :

```ts
const stack = new Stack<number>();
```

---

### 3. API claire et cohérente

Chaque structure expose une API simple :

```ts
stack.push(value);
stack.pop();
stack.peek();
```

---

### 4. Documentation complète

Chaque structure inclut :

- description
- exemples d’utilisation
- complexité algorithmique
- cas d’usage concrets

---

## 📚 Documentation

La documentation est disponible :

- par structure dans `/docs`
- générée automatiquement avec TypeDoc

Générer la documentation :

```bash
npm run docs
```

---

## 🧪 Tests

Le projet inclut des tests unitaires.

Lancer les tests :

```bash
npm run test
```

---

## ⚙️ Développement

### Installation des dépendances

```bash
npm install
```

### Lancer en mode développement

```bash
npm run dev
```

### Build du projet

```bash
npm run build
```

---

## 📦 Publication

Avant publication :

```bash
npm run build
npm publish --access public
```

---

## 🔁 Versioning

Ce projet suit le **Semantic Versioning** :

```text
1.0.0 → version stable
1.0.1 → correction de bug
1.1.0 → nouvelle fonctionnalité
2.0.0 → changement majeur (breaking change)
```

---

## 🤝 Contribution

Les contributions sont les bienvenues !

1. Fork du projet
2. Création d’une branche
3. Ajout de fonctionnalités ou corrections
4. Pull Request

---

## 📄 Licence

MIT

---

## 💡 Objectif long terme

Devenir une référence en JavaScript/TypeScript pour :

- l’apprentissage des structures de données
- les projets backend
- la préparation aux entretiens techniques
