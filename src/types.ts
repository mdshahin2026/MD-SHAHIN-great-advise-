/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Guideline {
  id: number;
  text: string;
  category: "discipline" | "integrity" | "teamwork" | "growth" | "operations";
  categoryNameBengali: string;
}

export interface GoogleTask {
  id: string;
  title: string;
  notes?: string;
  status: "needsAction" | "completed";
  due?: string;
}

export interface GoogleTaskList {
  id: string;
  title: string;
}

export const OFFICE_GUIDELINES: Guideline[] = [
  {
    id: 1,
    text: "সময়ানুবর্তিতা সফলতার প্রথম ধাপ।",
    category: "discipline",
    categoryNameBengali: "শৃঙ্খলা ও সময়ানুবর্তিতা",
  },
  {
    id: 2,
    text: "সততা প্রতিষ্ঠানের সর্বশ্রেষ্ঠ সম্পদ।",
    category: "integrity",
    categoryNameBengali: "সততা ও পেশাদারিত্ব",
  },
  {
    id: 3,
    text: "শৃঙ্খলা কর্মপরিবেশকে সুন্দর করে।",
    category: "discipline",
    categoryNameBengali: "শৃঙ্খলা ও সময়ানুবর্তিতা",
  },
  {
    id: 4,
    text: "দায়িত্বশীলতা বিশ্বাস অর্জনের চাবিকাঠি।",
    category: "integrity",
    categoryNameBengali: "সততা ও পেশাদারিত্ব",
  },
  {
    id: 5,
    text: "সম্মান দিন, সম্মান পান।",
    category: "teamwork",
    categoryNameBengali: "সহযোগিতা ও দলগত কাজ",
  },
  {
    id: 6,
    text: "পরিচ্ছন্নতা কর্মস্থলের মর্যাদা বাড়ায়।",
    category: "operations",
    categoryNameBengali: "কর্মপরিবেশ ও পরিচালনা",
  },
  {
    id: 7,
    text: "দলগত কাজ সাফল্যকে ত্বরান্বিত করে।",
    category: "teamwork",
    categoryNameBengali: "সহযোগিতা ও দলগত কাজ",
  },
  {
    id: 8,
    text: "নিয়ম মেনে চলাই প্রকৃত পেশাদারিত্ব।",
    category: "discipline",
    categoryNameBengali: "শৃঙ্খলা ও সময়ানুবর্তিতা",
  },
  {
    id: 9,
    text: "অপ্রয়োজনীয় সময় নষ্ট করবেন না।",
    category: "discipline",
    categoryNameBengali: "শৃঙ্খলা ও সময়ানুবর্তিতা",
  },
  {
    id: 10,
    text: "প্রতিটি কাজ নিষ্ঠার সঙ্গে সম্পন্ন করুন।",
    category: "integrity",
    categoryNameBengali: "সততা ও পেশাদারিত্ব",
  },
  {
    id: 11,
    text: "অফিসের সম্পদ নিজের সম্পদের মতো সংরক্ষণ করুন।",
    category: "operations",
    categoryNameBengali: "কর্মপরিবেশ ও পরিচালনা",
  },
  {
    id: 12,
    text: "ভদ্র আচরণ সুন্দর কর্মসংস্কৃতির পরিচয়।",
    category: "teamwork",
    categoryNameBengali: "সহযোগিতা ও দলগত কাজ",
  },
  {
    id: 13,
    text: "গোপনীয় তথ্য সুরক্ষিত রাখা সবার দায়িত্ব।",
    category: "integrity",
    categoryNameBengali: "সততা ও পেশাদারিত্ব",
  },
  {
    id: 14,
    text: "ভুল থেকে শিক্ষা নিন, একই ভুল পুনরাবৃত্তি করবেন না।",
    category: "growth",
    categoryNameBengali: "ব্যক্তিগত ও প্রাতিষ্ঠানিক বৃদ্ধি",
  },
  {
    id: 15,
    text: "প্রতিদিন নিজেকে গতকালের চেয়ে উন্নত করুন।",
    category: "growth",
    categoryNameBengali: "ব্যক্তিগত ও প্রাতিষ্ঠানিক বৃদ্ধি",
  },
  {
    id: 16,
    text: "সমস্যা নয়, সমাধানের অংশ হোন।",
    category: "growth",
    categoryNameBengali: "ব্যক্তিগত ও প্রাতিষ্ঠানিক বৃদ্ধি",
  },
  {
    id: 17,
    text: "সহযোগিতাই কর্মক্ষেত্রের শক্তি।",
    category: "teamwork",
    categoryNameBengali: "সহযোগিতা ও দলগত কাজ",
  },
  {
    id: 18,
    text: "সঠিক সিদ্ধান্তের ভিত্তি হলো সঠিক তথ্য।",
    category: "operations",
    categoryNameBengali: "কর্মপরিবেশ ও পরিচালনা",
  },
  {
    id: 19,
    text: "কর্মই মানুষের প্রকৃত পরিচয়।",
    category: "growth",
    categoryNameBengali: "ব্যক্তিগত ও প্রাতিষ্ঠানিক বৃদ্ধি",
  },
  {
    id: 20,
    text: "সবার প্রতি ন্যায় ও সমান আচরণ নিশ্চিত করুন।",
    category: "teamwork",
    categoryNameBengali: "সহযোগিতা ও দলগত কাজ",
  },
  {
    id: 21,
    text: "নিরাপত্তা বিধি সর্বদা মেনে চলুন।",
    category: "operations",
    categoryNameBengali: "কর্মপরিবেশ ও পরিচালনা",
  },
  {
    id: 22,
    text: "হাসিমুখে সেবা দিন, আন্তরিকতা বজায় রাখুন।",
    category: "teamwork",
    categoryNameBengali: "সহযোগিতা ও দলগত কাজ",
  },
  {
    id: 23,
    text: "অভিযোগ নয়, উন্নয়নের প্রস্তাব দিন।",
    category: "growth",
    categoryNameBengali: "ব্যক্তিগত ও প্রাতিষ্ঠানিক বৃদ্ধি",
  },
  {
    id: 24,
    text: "প্রতিশ্রুতি রক্ষা করুন।",
    category: "integrity",
    categoryNameBengali: "সততা ও পেশাদারিত্ব",
  },
  {
    id: 25,
    text: "আজকের কাজ আজই সম্পন্ন করুন।",
    category: "discipline",
    categoryNameBengali: "শৃঙ্খলা ও সময়ানুবর্তিতা",
  },
  {
    id: 26,
    text: "কর্মস্থলে গুজব নয়, সত্যকে গুরুত্ব দিন।",
    category: "integrity",
    categoryNameBengali: "সততা ও পেশাদারিত্ব",
  },
  {
    id: 27,
    text: "ছোট কাজও গুরুত্বের সঙ্গে করুন।",
    category: "discipline",
    categoryNameBengali: "শৃঙ্খলা ও সময়ানুবর্তিতা",
  },
  {
    id: 28,
    text: "পারস্পরিক বিশ্বাস প্রতিষ্ঠানের ভিত্তি।",
    category: "teamwork",
    categoryNameBengali: "সহযোগিতা ও দলগত কাজ",
  },
  {
    id: 29,
    text: "সবার মতামতকে সম্মান করুন।",
    category: "teamwork",
    categoryNameBengali: "সহযোগিতা ও দলগত কাজ",
  },
  {
    id: 30,
    text: "প্রতিষ্ঠানের সাফল্য আমাদের সবার সাফল্য।",
    category: "growth",
    categoryNameBengali: "ব্যক্তিগত ও প্রাতিষ্ঠানিক বৃদ্ধি",
  },
];
