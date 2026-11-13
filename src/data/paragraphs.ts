import {
    Difficulty,
    Language
  } from "@/types";
  
  export const paragraphs: Record<
    Language,
    Record<Difficulty, string[]>
  > = {
    english: {
      easy: [
        "The sun is bright and the sky is blue. Birds fly across the open sky.",
        "I like to learn new things every day. Practice makes us better.",
        "Typing is a useful skill. Regular practice can help you type faster.",
        "A good day starts with a positive mind and a clear goal.",
        "Small steps every day can lead to big results."
      ],
  
      medium: [
        "Learning to type quickly requires patience, accuracy, and consistent daily practice.",
        "Technology has changed the way we communicate, work, study, and share information.",
        "Small improvements every day can create a big difference over a long period of time.",
        "A focused learner understands that mistakes are part of the journey toward improvement.",
        "Good habits are built through repetition, discipline, patience, and consistent effort."
      ],
  
      hard: [
        "Modern software development requires developers to solve complex problems while maintaining readability, performance, scalability, and security.",
        "Successful communication depends not only on expressing ideas clearly, but also on understanding different perspectives and responding thoughtfully.",
        "Artificial intelligence is transforming industries by helping people analyze information, automate repetitive tasks, and make better decisions.",
        "Creative problem solving requires curiosity, logical thinking, experimentation, careful observation, and the willingness to learn from failure."
      ]
    },
  
    bangla: {
      easy: [
        "আমি প্রতিদিন নতুন কিছু শিখতে ভালোবাসি। নিয়মিত অনুশীলন আমাদের দক্ষ করে তোলে।",
        "সকালে আকাশ পরিষ্কার ছিল এবং পাখিরা সুন্দরভাবে উড়ছিল।",
        "ভালোভাবে শেখার জন্য নিয়মিত অনুশীলন করা প্রয়োজন।",
        "ছোট ছোট চেষ্টা একদিন বড় সফলতা এনে দিতে পারে।"
      ],
  
      medium: [
        "প্রতিদিন কিছু সময় নির্দিষ্ট করে অনুশীলন করলে টাইপিংয়ের গতি এবং নির্ভুলতা ধীরে ধীরে বৃদ্ধি পায়।",
        "প্রযুক্তি আমাদের জীবনকে সহজ করেছে এবং যোগাযোগের নতুন নতুন সুযোগ তৈরি করেছে।",
        "একজন সফল শিক্ষার্থী ভুলকে ভয় না পেয়ে সেগুলো থেকে শিক্ষা নেওয়ার চেষ্টা করে।",
        "নিয়মিত অনুশীলন একজন শিক্ষার্থীর আত্মবিশ্বাস এবং দক্ষতা দুটোই বৃদ্ধি করতে পারে।"
      ],
  
      hard: [
        "আধুনিক প্রযুক্তির দ্রুত পরিবর্তনের সঙ্গে তাল মিলিয়ে চলতে হলে নতুন জ্ঞান অর্জনের পাশাপাশি নিয়মিত অনুশীলন এবং বাস্তব অভিজ্ঞতা প্রয়োজন।",
        "কৃত্রিম বুদ্ধিমত্তা বর্তমানে বিভিন্ন ক্ষেত্রে মানুষের কাজকে সহজ করছে এবং তথ্য বিশ্লেষণের মাধ্যমে সিদ্ধান্ত গ্রহণের প্রক্রিয়াকে আরও কার্যকর করে তুলছে।",
        "সফলভাবে কোনো জটিল সমস্যা সমাধান করতে হলে ধৈর্য, যৌক্তিক চিন্তাভাবনা, সৃজনশীলতা এবং প্রয়োজনীয় তথ্য বিশ্লেষণের দক্ষতা থাকা গুরুত্বপূর্ণ।"
      ]
    }
  };
  
  export function getRandomParagraph(
    language: Language,
    difficulty: Difficulty
  ) {
    const list = paragraphs[language][difficulty];
  
    return list[
      Math.floor(Math.random() * list.length)
    ];
  }