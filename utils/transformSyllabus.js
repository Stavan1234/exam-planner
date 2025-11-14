// Transform Firebase syllabus data to UI format
export function transformSyllabusData(firebaseData) {
  if (!firebaseData) return null;

  // Handle different data formats from Firebase
  let subjectsArray = null;

  // Case 1: Direct array
  if (Array.isArray(firebaseData)) {
    subjectsArray = firebaseData;
  }
  // Case 2: Wrapped in payload
  else if (firebaseData.payload && Array.isArray(firebaseData.payload)) {
    subjectsArray = firebaseData.payload;
  }
  // Case 3: Wrapped in subjects
  else if (firebaseData.subjects && Array.isArray(firebaseData.subjects)) {
    subjectsArray = firebaseData.subjects;
  }
  // Case 4: Single subject object (unlikely but handle it)
  else if (firebaseData.id && firebaseData.modules) {
    subjectsArray = [firebaseData];
  }

  if (!subjectsArray || subjectsArray.length === 0) {
    console.warn('No valid subjects array found in Firebase data');
    return null;
  }

  // Transform each subject
  const transformedSubjects = subjectsArray.map((subject, subjectIndex) => {
    // Transform modules
    const transformedModules = (subject.modules || []).map((module, moduleIndex) => {
      // Transform topics from strings to objects
      const transformedTopics = (module.topics || []).map((topic, topicIndex) => {
        // If topic is already an object, use it (preserve existing state)
        if (typeof topic === 'object' && topic !== null) {
          return {
            id: topic.id || `topic_${module.id}_${topicIndex}`,
            title: topic.title || topic.name || String(topic),
            done: topic.done !== undefined ? topic.done : false,
            difficulty: topic.difficulty || 'normal',
            practice: topic.practice !== undefined ? topic.practice : 0
          };
        }
        // If topic is a string, convert to object
        return {
          id: `topic_${module.id}_${topicIndex}`,
          title: String(topic),
          done: false,
          difficulty: 'normal',
          practice: 0
        };
      });

      // Convert hours to number (handle "7-9" format by taking first number)
      let hoursNum = module.hours;
      if (typeof hoursNum === 'string') {
        // Extract first number from strings like "7-9" or "4-5"
        const match = hoursNum.match(/^(\d+)/);
        hoursNum = match ? parseInt(match[1], 10) : 0;
      }
      if (typeof hoursNum !== 'number' || isNaN(hoursNum)) {
        hoursNum = 0;
      }

      return {
        id: module.id || `module_${subject.id}_${moduleIndex}`,
        title: module.title || module.name || 'Untitled Module',
        hours: hoursNum,
        priority: module.priority || 'Medium', // Default priority
        topics: transformedTopics
      };
    });

    return {
      id: subject.id || `subject_${subject.code || subjectIndex}`,
      name: subject.name || subject.title || 'Untitled Subject',
      code: subject.code || '',
      credits: subject.credits || 0,
      details: subject.details || {},
      modules: transformedModules
    };
  });

  return {
    subjects: transformedSubjects
  };
}

