export const jobs = [
  {
    id: 1,
    title: "Software Development Engineer",
    company: "Google",
    location: "Bangalore, India",
    salary: "₹30L - ₹45L",
    tags: ["Full-time", "Remote", "React", "Go"],
    logo: "https://cdn.simpleicons.org/google/4285F4"
  },
  {
    id: 2,
    title: "Frontend Developer",
    company: "Meta",
    location: "Hyderabad, India",
    salary: "₹25L - ₹40L",
    tags: ["Full-time", "Hybrid", "React", "TypeScript"],
    logo: "https://cdn.simpleicons.org/meta/0668E1"
  },
  {
    id: 3,
    title: "Backend Engineer",
    company: "Amazon",
    location: "Pune, India",
    salary: "₹22L - ₹35L",
    tags: ["Contract", "Java", "AWS", "Spring Boot"],
    logo: "https://cdn.simpleicons.org/amazon/FF9900"
  }
];

export const dsaTopics = [
  {
    title: "Arrays & Hashing",
    problems: [
      { id: 1, name: "Two Sum", difficulty: "Easy", link: "https://leetcode.com/problems/two-sum/" },
      { id: 2, name: "Contains Duplicate", difficulty: "Easy", link: "https://leetcode.com/problems/contains-duplicate/" },
      { id: 3, name: "Valid Anagram", difficulty: "Easy", link: "https://leetcode.com/problems/valid-anagram/" },
      { id: 4, name: "Top K Frequent Elements", difficulty: "Medium", link: "https://leetcode.com/problems/top-k-frequent-elements/" }
    ]
  },
  {
    title: "Two Pointers",
    problems: [
      { id: 5, name: "Valid Palindrome", difficulty: "Easy", link: "https://leetcode.com/problems/valid-palindrome/" },
      { id: 6, name: "3Sum", difficulty: "Medium", link: "https://leetcode.com/problems/3sum/" },
      { id: 7, name: "Container With Most Water", difficulty: "Medium", link: "https://leetcode.com/problems/container-with-most-water/" }
    ]
  },
  {
    title: "Sliding Window",
    problems: [
      { id: 8, name: "Best Time to Buy and Sell Stock", difficulty: "Easy", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
      { id: 9, name: "Longest Substring Without Repeating Characters", difficulty: "Medium", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" }
    ]
  }
];

export const prepTracks = {
  aptitude: [
    { title: "Quantitative", topics: ["Percentage", "Profit & Loss", "Time & Work", "Probability"] },
    { title: "Logical", topics: ["Syllogism", "Blood Relations", "Coding-Decoding", "Seating Arrangement"] },
    { title: "Verbal", topics: ["Reading Comprehension", "Grammar", "Sentence Correction"] }
  ],
  technical: [
    { title: "Operating Systems", topics: ["Process Mgmt", "Memory Mgmt", "Deadlocks", "Threading"] },
    { title: "DBMS", topics: ["SQL Queries", "Normalization", "Indexing", "Transactions"] },
    { title: "Networking", topics: ["OSI Model", "TCP/IP", "HTTP/HTTPS", "DNS"] }
  ],
  hr: [
    { title: "Self Intro", content: "Learn how to pitch yourself in 60 seconds." },
    { title: "Strengths & Weaknesses", content: "Structuring your answers with examples." },
    { title: "Why should we hire you?", content: "Aligning your skills with company goals." }
  ]
};

export const companies = [
  {
    name: "TCS",
    pattern: "Aptitude (Numerical, Verbal, Reasoning) + Coding + Technical + HR",
    syllabus: "NQT Syllabus: Quantitative, Logical, Verbal, Programming Logic.",
    eligibility: "60% throughout in 10th, 12th, and UG/PG.",
    logo: "https://cdn.simpleicons.org/tata/003C71"
  },
  {
    name: "Infosys",
    pattern: "Online Test (Reasoning, Math, Verbal, Pseudo Code, Puzzle) + Interview",
    syllabus: "InfyTQ / HackWithInfy patterns.",
    eligibility: "60% or 6.0 CGPA.",
    logo: "https://cdn.simpleicons.org/infosys/007CC3"
  },
  {
    name: "Accenture",
    pattern: "Cognitive & Technical Assessment + Coding + Interview",
    syllabus: "Cloud computing, MS Office, Networking basics + DSA.",
    eligibility: "No active backlogs, 65% aggregate.",
    logo: "https://cdn.simpleicons.org/accenture/A100FF"
  }
];
