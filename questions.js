const questions = {
    easy: [
        { question: "Which data structure follows LIFO?", options: ["Queue", "Stack", "Array", "Tree"], answer: 1 },
        { question: "Array index starts from?", options: ["0", "1", "-1", "Depends"], answer: 0 },
        { question: "Which loop runs at least once?", options: ["for", "while", "do-while", "none"], answer: 2 },
        { question: "Which data type stores true/false?", options: ["int", "bool", "float", "char"], answer: 1 },
        { question: "Which operator is used for equality?", options: ["=", "==", "!=", "+"], answer: 1 },
        { question: "Which keyword defines a class in C++?", options: ["class", "object", "define", "struct"], answer: 0 },
        { question: "Which header is used for input/output in C++?", options: ["stdio.h", "iostream", "math.h", "string.h"], answer: 1 },
        { question: "Which data structure uses FIFO?", options: ["Stack", "Queue", "Tree", "Graph"], answer: 1 },
        { question: "What is 2^3?", options: ["6", "8", "4", "10"], answer: 1 },
        { question: "Which symbol ends a statement in C++?", options: [";", ":", ".", ","], answer: 0 }
    ],
    medium: [
        { question: "Time complexity of Binary Search?", options: ["O(n)", "O(log n)", "O(n^2)", "O(1)"], answer: 1 },
        { question: "Which traversal gives sorted order in BST?", options: ["Preorder", "Postorder", "Inorder", "Level order"], answer: 2 },
        { question: "Which sorting algorithm is fastest on average?", options: ["Bubble", "Quick", "Selection", "Insertion"], answer: 1 },
        { question: "Which data structure is used in BFS?", options: ["Stack", "Queue", "Heap", "Tree"], answer: 1 },
        { question: "Space complexity of Merge Sort?", options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"], answer: 1 },
        { question: "Which STL container stores unique values?", options: ["vector", "set", "array", "list"], answer: 1 },
        { question: "Which concept uses function calling itself?", options: ["Loop", "Recursion", "OOPS", "Inheritance"], answer: 1 },
        { question: "Worst case of Insertion Sort?", options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"], answer: 2 },
        { question: "Binary tree maximum nodes at level L?", options: ["2^L", "L^2", "2L", "L"], answer: 0 },
        { question: "Which data structure is used for undo operation?", options: ["Queue", "Stack", "Heap", "Tree"], answer: 1 }
    ],
    hard: [
        { question: "Worst case time complexity of Quick Sort?", options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"], answer: 2 },
        { question: "Time complexity of Heap Sort?", options: ["O(n)", "O(log n)", "O(n log n)", "O(n^2)"], answer: 2 },
        { question: "Which algorithm finds shortest path in weighted graph?", options: ["DFS", "Dijkstra", "BFS", "Kruskal"], answer: 1 },
        { question: "Which data structure is used internally in recursion?", options: ["Queue", "Stack", "Heap", "Array"], answer: 1 },
        { question: "Which algorithm detects cycle efficiently?", options: ["Binary Search", "Union-Find", "Merge Sort", "Greedy"], answer: 1 },
        { question: "Time complexity of inserting in AVL tree?", options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"], answer: 1 },
        { question: "Which technique is used in KMP algorithm?", options: ["Greedy", "Prefix Function", "Backtracking", "Divide"], answer: 1 },
        { question: "Time complexity of Floyd Warshall?", options: ["O(n)", "O(n^2)", "O(n^3)", "O(log n)"], answer: 2 },
        { question: "Which traversal is implemented using queue?", options: ["DFS", "BFS", "Inorder", "Postorder"], answer: 1 },
        { question: "Which algorithm is used for Minimum Spanning Tree?", options: ["Kruskal", "Dijkstra", "Binary Search", "KMP"], answer: 0 }
    ]
};