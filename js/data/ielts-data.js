/* ================= IELTS ACADEMIC DATA ================= */
(function (PUT) {
  PUT.data.ielts = {
    audioScript: [
      'Advisor: Welcome to the International Admissions Office. Today we are reviewing requirements for our new interdisciplinary undergraduate degrees.',
      'Student: Thank you. I am interested in bioinformatics or environmental policy. What IELTS score do I need?',
      'Advisor: For direct entry into interdisciplinary degrees, the university requires an overall IELTS Academic band of 7.0, with no individual section below 6.5.',
      'Student: What if my score is 6.5 overall?',
      'Advisor: In that case, you can complete an eight-week pre-sessional academic English course during July and August before classes begin in September.',
      'Student: Are there scholarships available for international applicants?',
      'Advisor: Yes. Merit scholarships cover up to fifty percent of tuition, and the priority application deadline is March fifteenth. Employers consistently tell us they value graduates who adapt quickly to ambiguous environments and collaborate across technical and policy teams.'
    ].join(' '),

    listeningRaw: [
      { q: '1. What overall IELTS Academic band is required for direct entry?', opts: ['7.0', '6.0', '7.5', '8.0'], a: 0 },
      { q: '2. What is the minimum required score for each individual section?', opts: ['6.5', '6.0', '7.0', '5.5'], a: 0 },
      { q: '3. Which degree type is discussed in the dialogue?', opts: ['Interdisciplinary degrees', 'Law only', 'Medicine only', 'Fine arts only'], a: 0 },
      { q: '4. Which two fields did the student mention as interests?', opts: ['Bioinformatics and environmental policy', 'Economics and literature', 'Architecture and chemistry', 'History and physics'], a: 0 },
      { q: '5. How long is the pre-sessional English course for students with Band 6.5?', opts: ['Eight weeks', 'Four weeks', 'Twelve weeks', 'Six months'], a: 0 },
      { q: '6. When do regular university classes begin?', opts: ['September', 'July', 'March', 'October'], a: 0 },
      { q: '7. Up to what percentage of tuition can merit scholarships cover?', opts: ['50%', '25%', '75%', '100%'], a: 0 },
      { q: '8. What quality do employers value most according to the advisor?', opts: ['Fast adaptation to ambiguous environments', 'Memorizing textbooks', 'Working strictly alone', 'Avoiding teamwork'], a: 0 }
    ],

    readingTitle: 'The Rise of Interdisciplinary Education',
    readingParagraphs: [
      'In the twenty-first century, universities increasingly offer interdisciplinary degrees that combine analytical rigor with social awareness. Programs such as bioinformatics, cognitive science, and environmental policy bring together faculty from engineering, medicine, law, and the humanities. Employers report that graduates of these programs adapt faster to ambiguous environments, communicate across teams more effectively, and bring creative problem-solving to complex projects.',
      'However, critics argue that interdisciplinary degrees can lack depth in any single discipline. Proponents respond that the modern workplace itself is interdisciplinary: the most pressing challenges — climate change, public health, artificial intelligence — cannot be solved within one faculty. As a result, admissions committees increasingly look for students who can demonstrate curiosity beyond a single subject, evidence of independent research, and the ability to integrate knowledge from multiple fields.',
      'One of the most significant developments has been the rise of project-based learning. In these programs, students work in teams on real-world problems, often partnering with industry or government agencies. This approach not only builds technical skills but also fosters communication, leadership, and the ability to navigate uncertainty. Graduates often report that the most valuable lesson was not a specific formula or theory, but the habit of asking better questions.',
      'Yet the financial model of interdisciplinary education remains fragile. Small cohorts, specialised equipment, and team-teaching are expensive. Many institutions rely on philanthropic donations or industry partnerships to sustain these programs. Whether interdisciplinary education becomes the norm or remains a niche offering for the privileged few will depend on how universities balance innovation with accessibility.'
    ],

    readingRaw: [
      { q: '1. What do interdisciplinary degrees combine?', opts: ['Analytical rigor and social awareness', 'Only laboratory experiments', 'Only business courses', 'Only humanities'], a: 0 },
      { q: '2. Which of the following is mentioned as an interdisciplinary program?', opts: ['Cognitive science', 'Classical philology', 'Dental surgery', 'Accounting'], a: 0 },
      { q: '3. What is the main criticism raised against interdisciplinary degrees?', opts: ['They may lack depth in a single discipline', 'They take ten years to finish', 'They exclude science students', 'They have no tuition fees'], a: 0 },
      { q: '4. What do admissions committees increasingly look for?', opts: ['Curiosity beyond one subject and independent research', 'Only athletic trophies', 'Only high school attendance', 'Only memorization speed'], a: 0 },
      { q: '5. In paragraph 1, the word "ambiguous" is closest in meaning to:', opts: ['Unclear or uncertain', 'Strict and fixed', 'Simple and routine', 'Wealthy'], a: 0 },
      { q: '6. According to graduates of project-based learning, what was the most valuable lesson?', opts: ['The habit of asking better questions', 'Memorizing a single formula', 'Avoiding external partners', 'Studying entirely alone'], a: 0 },
      { q: '7. Why is the financial model of interdisciplinary education described as fragile?', opts: ['Small cohorts, equipment, and team-teaching are costly', 'Students refuse to enroll', 'Governments banned industry partnerships', 'Online classes are illegal'], a: 0 },
      { q: '8. How can the author’s tone throughout the passage best be described?', opts: ['Balanced and objective', 'Hostile and sarcastic', 'Playful and informal', 'Dismissive'], a: 0 }
    ],

    writingTopics: [
      {
        title: 'Тема 1: Онлайн-обучение vs традиционные классы',
        prompt: 'Some people believe online education will eventually replace traditional classrooms, while others argue face-to-face learning remains irreplaceable. Discuss both views and give your own opinion. (250+ words)',
        keywords: ['online', 'education', 'traditional', 'classroom', 'students', 'learning', 'flexibility', 'interaction', 'teachers', 'digital']
      },
      {
        title: 'Тема 2: Искусственный интеллект и рынок труда',
        prompt: 'Artificial intelligence is rapidly automating jobs across many industries. Do the advantages of AI in the workplace outweigh the disadvantages? (250+ words)',
        keywords: ['ai', 'artificial', 'intelligence', 'jobs', 'work', 'market', 'automation', 'employment', 'skills', 'productivity', 'economy']
      },
      {
        title: 'Тема 3: Ответственность за климат — личная или государственная',
        prompt: 'Some argue that individuals should take primary responsibility for fighting climate change, while others say only governments and corporations can make a real impact. Discuss both views. (250+ words)',
        keywords: ['climate', 'environment', 'responsibility', 'government', 'individual', 'carbon', 'emissions', 'policy', 'energy', 'pollution']
      },
      {
        title: 'Тема 4: Удалённая работа — плюсы и минусы',
        prompt: 'Remote work has become common worldwide. What are the main benefits and drawbacks of working from home for employees and companies? (250+ words)',
        keywords: ['remote', 'work', 'office', 'home', 'productivity', 'balance', 'commute', 'communication', 'flexibility', 'isolation']
      }
    ],

    speakingTopics: [
      {
        title: 'Тема 1: Как технологии меняют образование',
        prompt: 'Describe how modern technology has changed the way students study today. Mention specific tools, benefits, possible distractions, and how you expect education to look in 10 years.',
        keywords: ['technology', 'education', 'learning', 'school', 'student', 'online', 'tools', 'access', 'future', 'teachers']
      },
      {
        title: 'Тема 2: Важность изучения иностранных языков',
        prompt: 'Explain why learning foreign languages is important in a globalized world. Share your personal experience, challenges, and how languages open career or study opportunities.',
        keywords: ['language', 'foreign', 'english', 'learn', 'speak', 'communication', 'culture', 'career', 'abroad', 'university']
      },
      {
        title: 'Тема 3: Городская жизнь vs жизнь в деревне',
        prompt: 'Compare living in a large metropolis with living in a small town or countryside. Discuss opportunities, stress, community, and where you would prefer to study and live.',
        keywords: ['city', 'village', 'countryside', 'life', 'people', 'opportunities', 'nature', 'transport', 'quiet', 'community']
      },
      {
        title: 'Тема 4: Влияние социальных сетей на общение',
        prompt: 'Discuss how social media affects friendships, mental health, and information sharing among young people. Do you think its overall impact is positive or negative?',
        keywords: ['social', 'media', 'network', 'communication', 'online', 'people', 'friends', 'information', 'health', 'attention']
      }
    ]
  };
})(window.PUT);
