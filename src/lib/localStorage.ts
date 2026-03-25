interface User {
  id: string;
  name: string;
  phone: string;
  birthdate: string;
  governorate: string;
  center: string;
  district: string;
  section: string;
  gender: string;
  password: string;
  joinDate: string;
  examsCount: number;
}

interface Subject {
  id: string;
  name: string;
  sections: string[];
  studentsCount: number;
  examsCount: number;
  description: string;
}

interface Exam {
  id: string;
  title: string;
  subject: string;
  questionsCount: number;
  duration: number;
  questions: Question[];
  createdAt: string;
}

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface ExamCode {
  id: string;
  code: string;
  type: 'exam' | 'content';
  targetId: string;
  subjectId: string;
  assignedUserId?: string;
  isUsed: boolean;
  createdAt: string;
  usedAt?: string;
}

interface ExamResult {
  id: string;
  userId: string;
  examId: string;
  score: number;
  answers: number[];
  date: string;
  duration: string;
}

interface Content {
  id: string;
  title: string;
  subjectId: string;
  type: 'pdf' | 'video' | 'document';
  filePath: string;
  uploadDate: string;
}

interface Transaction {
  id: string;
  userId: string;
  type: 'exam_start' | 'exam_complete' | 'content_view' | 'code_use' | 'login';
  description: string;
  examId?: string;
  contentId?: string;
  codeId?: string;
  score?: number;
  date: string;
  time: string;
}

// Helper function to safely get from localStorage with proper error handling
const getFromStorage = (key: string, defaultValue: any = []) => {
  try {
    const item = localStorage.getItem(key);
    if (!item) return defaultValue;
    const parsed = JSON.parse(item);
    return Array.isArray(parsed) ? parsed : defaultValue;
  } catch (error) {
    console.error(`Error reading ${key} from localStorage:`, error);
    return defaultValue;
  }
};

// Helper function to safely save to localStorage
const saveToStorage = (key: string, data: any) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error(`Error saving ${key} to localStorage:`, error);
    return false;
  }
};

// Generate random exam code
const generateExamCode = () => {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
};

// User management
export const saveUser = (user: Omit<User, 'id' | 'joinDate' | 'examsCount'>) => {
  const users = getUsers();
  
  // Check if user already exists
  const existingUser = users.find(u => u.phone === user.phone);
  if (existingUser) {
    throw new Error('رقم الهاتف مسجل بالفعل');
  }
  
  const newUser: User = {
    ...user,
    id: Date.now().toString(),
    joinDate: new Date().toISOString().split('T')[0],
    examsCount: 0
  };
  
  users.push(newUser);
  saveToStorage('shadovate_users', users);
  
  // Update subjects count
  updateSubjectsStudentCount();
  
  // Add registration transaction
  addTransaction({
    userId: newUser.id,
    type: 'login',
    description: 'تسجيل حساب جديد',
    date: new Date().toISOString().split('T')[0],
    time: new Date().toLocaleTimeString('ar-EG')
  });
  
  return newUser;
};

export const getUsers = (): User[] => {
  return getFromStorage('shadovate_users', []);
};

export const findUser = (phone: string, password: string): User | null => {
  const users = getUsers();
  const user = users.find(user => user.phone === phone && user.password === password) || null;
  
  if (user) {
    // Add login transaction
    addTransaction({
      userId: user.id,
      type: 'login',
      description: 'تسجيل دخول',
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString('ar-EG')
    });
  }
  
  return user;
};

export const getCurrentUser = (): User | null => {
  const currentUserId = localStorage.getItem('shadovate_current_user');
  if (!currentUserId) return null;
  const users = getUsers();
  return users.find(user => user.id === currentUserId) || null;
};

export const setCurrentUser = (userId: string) => {
  localStorage.setItem('shadovate_current_user', userId);
};

export const logout = () => {
  localStorage.removeItem('shadovate_current_user');
};

export const deleteUser = (userId: string) => {
  const users = getUsers();
  const filteredUsers = users.filter(user => user.id !== userId);
  saveToStorage('shadovate_users', filteredUsers);
  
  // Also delete user's transactions
  const transactions = getTransactions();
  const filteredTransactions = transactions.filter(t => t.userId !== userId);
  saveToStorage('shadovate_transactions', filteredTransactions);
  
  updateSubjectsStudentCount();
};

export const updateUser = (userId: string, updates: Partial<User>) => {
  const users = getUsers();
  const userIndex = users.findIndex(user => user.id === userId);
  if (userIndex !== -1) {
    users[userIndex] = { ...users[userIndex], ...updates };
    saveToStorage('shadovate_users', users);
    return users[userIndex];
  }
  return null;
};

// Search and filter functions
export const searchUsers = (query: string, filters?: { section?: string; governorate?: string; gender?: string }) => {
  const users = getUsers();
  let filteredUsers = users;
  
  // Apply search query
  if (query) {
    const lowerQuery = query.toLowerCase();
    filteredUsers = filteredUsers.filter(user => 
      user.name.toLowerCase().includes(lowerQuery) ||
      user.phone.includes(query) ||
      user.governorate.toLowerCase().includes(lowerQuery)
    );
  }
  
  // Apply filters
  if (filters) {
    if (filters.section) {
      filteredUsers = filteredUsers.filter(user => user.section === filters.section);
    }
    if (filters.governorate) {
      filteredUsers = filteredUsers.filter(user => user.governorate === filters.governorate);
    }
    if (filters.gender) {
      filteredUsers = filteredUsers.filter(user => user.gender === filters.gender);
    }
  }
  
  return filteredUsers;
};

// Subject management
export const saveSubject = (subject: Omit<Subject, 'id' | 'studentsCount' | 'examsCount'>) => {
  const subjects = getSubjects();
  const newSubject: Subject = {
    ...subject,
    id: Date.now().toString(),
    studentsCount: 0,
    examsCount: 0
  };
  subjects.push(newSubject);
  saveToStorage('shadovate_subjects', subjects);
  
  // Update student count
  updateSubjectsStudentCount();
  
  return newSubject;
};

export const getSubjects = (): Subject[] => {
  return getFromStorage('shadovate_subjects', []);
};

export const getSubjectsByUserSection = (userSection: string): Subject[] => {
  const subjects = getSubjects();
  return subjects.filter(subject => 
    subject.sections.includes(userSection) || 
    subject.sections.includes('all_sections')
  );
};

export const deleteSubject = (subjectId: string) => {
  const subjects = getSubjects();
  const filteredSubjects = subjects.filter(subject => subject.id !== subjectId);
  saveToStorage('shadovate_subjects', filteredSubjects);
};

export const updateSubject = (subjectId: string, updates: Partial<Subject>) => {
  const subjects = getSubjects();
  const subjectIndex = subjects.findIndex(subject => subject.id === subjectId);
  if (subjectIndex !== -1) {
    subjects[subjectIndex] = { ...subjects[subjectIndex], ...updates };
    saveToStorage('shadovate_subjects', subjects);
    updateSubjectsStudentCount();
    return subjects[subjectIndex];
  }
  return null;
};

// Update subjects student count based on user sections
const updateSubjectsStudentCount = () => {
  const subjects = getSubjects();
  const users = getUsers();
  
  subjects.forEach(subject => {
    const studentCount = users.filter(user => 
      subject.sections.includes(user.section) || 
      subject.sections.includes('all_sections')
    ).length;
    subject.studentsCount = studentCount;
  });
  
  saveToStorage('shadovate_subjects', subjects);
};

// Exam management
export const saveExam = (exam: Omit<Exam, 'id' | 'questions' | 'createdAt'>) => {
  const exams = getExams();
  
  const newExam: Exam = {
    ...exam,
    id: Date.now().toString(),
    questions: [],
    createdAt: new Date().toISOString()
  };
  
  exams.push(newExam);
  saveToStorage('shadovate_exams', exams);
  return newExam;
};

export const getExams = (): Exam[] => {
  return getFromStorage('shadovate_exams', []);
};

export const deleteExam = (examId: string) => {
  const exams = getExams();
  const filteredExams = exams.filter(exam => exam.id !== examId);
  saveToStorage('shadovate_exams', filteredExams);
};

export const updateExam = (examId: string, updates: Partial<Exam>) => {
  const exams = getExams();
  const examIndex = exams.findIndex(exam => exam.id === examId);
  if (examIndex !== -1) {
    exams[examIndex] = { ...exams[examIndex], ...updates };
    saveToStorage('shadovate_exams', exams);
    return exams[examIndex];
  }
  return null;
};

// Exam codes management
export const generateExamCodes = (count: number, type: 'exam' | 'content', targetId: string, targetName: string) => {
  const codes: ExamCode[] = [];
  const existingCodes = getExamCodes();
  
  for (let i = 0; i < count; i++) {
    let code;
    do {
      code = generateExamCode();
    } while (existingCodes.some(c => c.code === code) || codes.some(c => c.code === code));
    
    codes.push({
      id: Date.now().toString() + i,
      code,
      type,
      targetId,
      subjectId: targetName, // Using targetName as subjectId for now
      isUsed: false,
      createdAt: new Date().toISOString()
    });
  }
  
  const allCodes = [...existingCodes, ...codes];
  saveToStorage('shadovate_exam_codes', allCodes);
  return codes;
};

export const getExamCodes = (): ExamCode[] => {
  return getFromStorage('shadovate_exam_codes', []);
};

export const assignCodeToUser = (codeId: string, userId: string) => {
  const codes = getExamCodes();
  const codeIndex = codes.findIndex(code => code.id === codeId);
  if (codeIndex !== -1) {
    codes[codeIndex].assignedUserId = userId;
    saveToStorage('shadovate_exam_codes', codes);
    
    // Add transaction
    addTransaction({
      userId,
      type: 'code_use',
      description: `استخدام كود: ${codes[codeIndex].code}`,
      codeId,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString('ar-EG')
    });
    
    return true;
  }
  return false;
};

// Excel export for codes
export const exportCodesToExcel = (codes: ExamCode[]) => {
  const csvContent = [
    ['الكود', 'النوع', 'المادة', 'الحالة', 'تاريخ الإنشاء', 'المستخدم المعين'].join(','),
    ...codes.map(code => [
      code.code,
      code.type === 'exam' ? 'امتحان' : 'محتوى',
      code.subjectId,
      code.isUsed ? 'مستخدم' : 'غير مستخدم',
      new Date(code.createdAt).toLocaleDateString('ar-EG'),
      code.assignedUserId || 'غير معين'
    ].join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `exam_codes_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
};

// Exam results management
export const saveExamResult = (result: Omit<ExamResult, 'id'>) => {
  const results = getExamResults();
  const newResult: ExamResult = {
    ...result,
    id: Date.now().toString()
  };
  results.push(newResult);
  saveToStorage('shadovate_exam_results', results);
  
  // Add transaction
  addTransaction({
    userId: result.userId,
    type: 'exam_complete',
    description: `إنهاء امتحان - النتيجة: ${result.score}%`,
    examId: result.examId,
    score: result.score,
    date: result.date,
    time: new Date().toLocaleTimeString('ar-EG')
  });
  
  return newResult;
};

export const getExamResults = (): ExamResult[] => {
  return getFromStorage('shadovate_exam_results', []);
};

export const getUserExamResults = (userId: string): ExamResult[] => {
  const results = getExamResults();
  return results.filter(result => result.userId === userId);
};

// Content management
export const saveContent = (content: Omit<Content, 'id' | 'uploadDate'>) => {
  const contents = getContents();
  const newContent: Content = {
    ...content,
    id: Date.now().toString(),
    uploadDate: new Date().toISOString().split('T')[0]
  };
  contents.push(newContent);
  saveToStorage('shadovate_contents', contents);
  return newContent;
};

export const getContents = (): Content[] => {
  return getFromStorage('shadovate_contents', []);
};

export const getContentsBySubject = (subjectId: string): Content[] => {
  const contents = getContents();
  return contents.filter(content => content.subjectId === subjectId);
};

export const deleteContent = (contentId: string) => {
  const contents = getContents();
  const filteredContents = contents.filter(content => content.id !== contentId);
  saveToStorage('shadovate_contents', filteredContents);
};

export const updateContent = (contentId: string, updates: Partial<Content>) => {
  const contents = getContents();
  const contentIndex = contents.findIndex(content => content.id === contentId);
  if (contentIndex !== -1) {
    contents[contentIndex] = { ...contents[contentIndex], ...updates };
    saveToStorage('shadovate_contents', contents);
    return contents[contentIndex];
  }
  return null;
};

// Transaction management
export const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
  const transactions = getTransactions();
  const newTransaction: Transaction = {
    ...transaction,
    id: Date.now().toString()
  };
  transactions.push(newTransaction);
  saveToStorage('shadovate_transactions', transactions);
  return newTransaction;
};

export const getTransactions = (): Transaction[] => {
  return getFromStorage('shadovate_transactions', []);
};

export const getUserTransactions = (userId: string): Transaction[] => {
  const transactions = getTransactions();
  return transactions.filter(t => t.userId === userId).sort((a, b) => 
    new Date(b.date + ' ' + b.time).getTime() - new Date(a.date + ' ' + a.time).getTime()
  );
};

// Excel parsing for questions
export const parseExcelQuestions = (file: File): Promise<Question[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = e.target?.result as string;
        const lines = data.split('\n');
        const questions: Question[] = [];
        
        // Skip header row, start from index 1
        for (let i = 1; i < lines.length; i++) {
          const line = lines[i].trim();
          if (!line) continue;
          
          const columns = line.split(',').map(col => col.trim().replace(/"/g, ''));
          if (columns.length >= 7) {
            questions.push({
              id: Date.now().toString() + i,
              question: columns[0],
              options: [columns[1], columns[2], columns[3], columns[4]],
              correctAnswer: parseInt(columns[5]) - 1, // Convert to 0-based index
              explanation: columns[6]
            });
          }
        }
        
        resolve(questions);
      } catch (error) {
        reject(new Error('خطأ في تحليل ملف Excel. تأكد من تنسيق الملف الصحيح.'));
      }
    };
    
    reader.onerror = () => reject(new Error('خطأ في قراءة الملف'));
    reader.readAsText(file);
  });
};

// Statistics
export const getStatistics = () => {
  const users = getUsers();
  const subjects = getSubjects();
  const exams = getExams();
  const results = getExamResults();
  
  const averageScore = results.length > 0 
    ? Math.round(results.reduce((sum, result) => sum + result.score, 0) / results.length)
    : 0;
  
  return {
    totalUsers: users.length,
    totalSubjects: subjects.length,
    totalExams: exams.length,
    averageScore
  };
};

// Admin credentials
export const checkAdminCredentials = (phone: string, password: string): boolean => {
  return phone === "01044764610" && password === "Mohamed12345";
};

export const markCodeAsUsed = (codeId: string) => {
  const codes = getExamCodes();
  const codeIndex = codes.findIndex(code => code.id === codeId);
  if (codeIndex !== -1) {
    codes[codeIndex].isUsed = true;
    codes[codeIndex].usedAt = new Date().toISOString();
    saveToStorage('shadovate_exam_codes', codes);
    return true;
  }
  return false;
};
