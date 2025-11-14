// Sample syllabus data structure
// subjects → modules → topics → {done, difficulty, practice}

export const syllabusData = {
  subjects: [
    {
      id: 'math',
      name: 'Mathematics',
      modules: [
        {
          id: 'algebra',
          title: 'Algebra',
          hours: 20,
          priority: 'High',
          topics: [
            {
              id: 'linear-equations',
              title: 'Linear Equations',
              done: false,
              difficulty: 'normal',
              practice: 0
            },
            {
              id: 'quadratic-equations',
              title: 'Quadratic Equations',
              done: false,
              difficulty: 'hard',
              practice: 0
            },
            {
              id: 'polynomials',
              title: 'Polynomials',
              done: true,
              difficulty: 'easy',
              practice: 3
            }
          ]
        },
        {
          id: 'calculus',
          title: 'Calculus',
          hours: 30,
          priority: 'High',
          topics: [
            {
              id: 'limits',
              title: 'Limits and Continuity',
              done: false,
              difficulty: 'hard',
              practice: 1
            },
            {
              id: 'derivatives',
              title: 'Derivatives',
              done: false,
              difficulty: 'normal',
              practice: 0
            },
            {
              id: 'integrals',
              title: 'Integrals',
              done: false,
              difficulty: 'hard',
              practice: 0
            }
          ]
        },
        {
          id: 'geometry',
          title: 'Geometry',
          hours: 15,
          priority: 'Medium',
          topics: [
            {
              id: 'triangles',
              title: 'Triangles',
              done: true,
              difficulty: 'easy',
              practice: 2
            },
            {
              id: 'circles',
              title: 'Circles',
              done: false,
              difficulty: 'normal',
              practice: 0
            }
          ]
        }
      ]
    },
    {
      id: 'physics',
      name: 'Physics',
      modules: [
        {
          id: 'mechanics',
          title: 'Mechanics',
          hours: 25,
          priority: 'High',
          topics: [
            {
              id: 'kinematics',
              title: 'Kinematics',
              done: false,
              difficulty: 'normal',
              practice: 0
            },
            {
              id: 'dynamics',
              title: 'Dynamics',
              done: false,
              difficulty: 'hard',
              practice: 0
            },
            {
              id: 'energy',
              title: 'Work and Energy',
              done: true,
              difficulty: 'normal',
              practice: 1
            }
          ]
        },
        {
          id: 'thermodynamics',
          title: 'Thermodynamics',
          hours: 18,
          priority: 'Medium',
          topics: [
            {
              id: 'laws',
              title: 'Laws of Thermodynamics',
              done: false,
              difficulty: 'hard',
              practice: 0
            },
            {
              id: 'heat-transfer',
              title: 'Heat Transfer',
              done: false,
              difficulty: 'normal',
              practice: 0
            }
          ]
        }
      ]
    },
    {
      id: 'chemistry',
      name: 'Chemistry',
      modules: [
        {
          id: 'organic',
          title: 'Organic Chemistry',
          hours: 22,
          priority: 'High',
          topics: [
            {
              id: 'hydrocarbons',
              title: 'Hydrocarbons',
              done: false,
              difficulty: 'normal',
              practice: 0
            },
            {
              id: 'functional-groups',
              title: 'Functional Groups',
              done: true,
              difficulty: 'easy',
              practice: 2
            },
            {
              id: 'reactions',
              title: 'Organic Reactions',
              done: false,
              difficulty: 'hard',
              practice: 1
            }
          ]
        },
        {
          id: 'inorganic',
          title: 'Inorganic Chemistry',
          hours: 20,
          priority: 'Medium',
          topics: [
            {
              id: 'periodic-table',
              title: 'Periodic Table',
              done: true,
              difficulty: 'easy',
              practice: 4
            },
            {
              id: 'bonding',
              title: 'Chemical Bonding',
              done: false,
              difficulty: 'normal',
              practice: 0
            }
          ]
        }
      ]
    },
    {
      id: 'biology',
      name: 'Biology',
      modules: [
        {
          id: 'cell-biology',
          title: 'Cell Biology',
          hours: 16,
          priority: 'Medium',
          topics: [
            {
              id: 'cell-structure',
              title: 'Cell Structure',
              done: true,
              difficulty: 'easy',
              practice: 3
            },
            {
              id: 'cell-division',
              title: 'Cell Division',
              done: false,
              difficulty: 'normal',
              practice: 0
            }
          ]
        },
        {
          id: 'genetics',
          title: 'Genetics',
          hours: 24,
          priority: 'High',
          topics: [
            {
              id: 'mendelian',
              title: 'Mendelian Genetics',
              done: false,
              difficulty: 'normal',
              practice: 0
            },
            {
              id: 'molecular',
              title: 'Molecular Genetics',
              done: false,
              difficulty: 'hard',
              practice: 0
            }
          ]
        }
      ]
    }
  ]
};

