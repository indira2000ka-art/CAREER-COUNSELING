/* ================= DIGITAL SAT (54 R&W + 54 Math, progressive Easy -> Med -> Hard) ================= */
(function (PUT) {
  /* 54 unique, factually verified R&W questions: 1–18 Easy, 19–36 Medium, 37–54 Hard */
  const satRwRaw = [
    /* Easy 1–18 */
    ['Standard English Conventions', 'Each candidate ___ submitted a complete portfolio before the deadline.', ['has', 'have', 'having', 'are'], 0],
    ['Craft & Structure', 'The word "mitigate" most nearly means:', ['lessen', 'worsen', 'amplify', 'ignore'], 0],
    ['Standard English Conventions', 'Choose the correct verb form: She ___ to the robotics conference yesterday.', ['went', 'goes', 'will go', 'gone'], 0],
    ['Standard English Conventions', 'Which of the following is a complete sentence?', ['The laboratory opened early.', 'Because the laboratory opened.', 'Opening the laboratory early.', 'When the laboratory opened.'], 0],
    ['Craft & Structure', 'The word "pragmatic" most nearly means:', ['practical', 'theoretical', 'emotional', 'unusual'], 0],
    ['Craft & Structure', 'The word "advocate" is closest in meaning to:', ['support', 'oppose', 'delay', 'conceal'], 0],
    ['Standard English Conventions', 'Which sentence uses a semicolon correctly?', ['I study biology; I also enjoy chemistry.', 'I study biology, I also enjoy chemistry.', 'I study biology I also enjoy chemistry.', 'I study biology; and I enjoy chemistry.'], 0],
    ['Craft & Structure', 'The word "candid" most nearly means:', ['honest', 'secretive', 'lazy', 'hostile'], 0],
    ['Standard English Conventions', 'Choose the correct pronoun: Between you and ___, the experiment succeeded.', ['me', 'I', 'myself', 'mine'], 0],
    ['Expression of Ideas', 'The transition word "however" primarily signals:', ['contrast', 'addition', 'cause and effect', 'chronology'], 0],
    ['Craft & Structure', 'The word "resilient" most nearly means:', ['able to recover quickly', 'fragile', 'indifferent', 'hesitant'], 0],
    ['Standard English Conventions', 'Which sentence is grammatically correct?', ['She and I presented the findings.', 'She and me presented the findings.', 'Me and she presented the findings.', 'Her and I presented the findings.'], 0],
    ['Craft & Structure', 'The word "ambiguous" most nearly means:', ['unclear', 'explicit', 'bright', 'certain'], 0],
    ['Standard English Conventions', 'Choose the correct preposition: She is especially skilled ___ mathematics.', ['at', 'on', 'for', 'into'], 0],
    ['Craft & Structure', 'The word "novice" most nearly means:', ['beginner', 'expert', 'director', 'mentor'], 0],
    ['Standard English Conventions', 'Which sentence uses passive voice?', ['The bridge was designed by local engineers.', 'Local engineers designed the bridge.', 'Local engineers will design the bridge.', 'Local engineers design bridges.'], 0],
    ['Craft & Structure', 'Which word is the closest synonym for "diligent"?', ['hardworking', 'careless', 'impatient', 'passive'], 0],
    ['Standard English Conventions', 'Which of the following is a compound sentence?', ['I enjoy physics, and my brother studies economics.', 'I enjoy physics very much.', 'Because I enjoy physics.', 'Enjoying physics every day.'], 0],

    /* Medium 19–36 */
    ['Expression of Ideas', 'Production costs rose sharply; ___, overall efficiency improved by 18%.', ['nevertheless', 'similarly', 'therefore', 'for instance'], 0],
    ['Standard English Conventions', 'Choose the sentence with correct punctuation:', ['I revised the draft; however, the data still needed checking.', 'I revised the draft, however the data still needed checking.', 'I revised the draft however, the data still needed checking.', 'I revised the draft however the data, still needed checking.'], 0],
    ['Information & Ideas', 'The initial findings were ___ by three independent laboratories that replicated the exact results.', ['corroborated', 'undermined', 'ignored', 'fabricated'], 0],
    ['Craft & Structure', 'The word "ephemeral" most nearly means:', ['short-lived', 'permanent', 'heavy', 'predictable'], 0],
    ['Standard English Conventions', 'Choose the correct verb: The number of international applicants ___ risen this year.', ['has', 'have', 'are', 'were'], 0],
    ['Craft & Structure', 'The word "ubiquitous" most nearly means:', ['found everywhere', 'extremely rare', 'outdated', 'hidden'], 0],
    ['Standard English Conventions', 'Which of the following is a sentence fragment?', ['Although the weather improved before noon.', 'The weather improved before noon.', 'Before noon, the storm finally passed.', 'The sky cleared quickly.'], 0],
    ['Craft & Structure', '"Pragmatic" is to "practical" as "dogmatic" is to:', ['rigid', 'flexible', 'curious', 'modest'], 0],
    ['Information & Ideas', 'The archaeologist’s hypothesis was ___ by newly discovered pottery fragments dating to the same era.', ['supported', 'dismissed', 'concealed', 'reversed'], 0],
    ['Craft & Structure', 'The word "tenacious" most nearly means:', ['persistent', 'careless', 'timid', 'temporary'], 0],
    ['Standard English Conventions', 'Which of the following is a run-on (fused) sentence?', ['The sensor failed the team replaced it immediately.', 'The sensor failed; the team replaced it immediately.', 'The sensor failed, so the team replaced it immediately.', 'When the sensor failed, the team replaced it.'], 0],
    ['Craft & Structure', 'The word "scrutinize" most nearly means:', ['examine closely', 'skip quickly', 'celebrate', 'estimate roughly'], 0],
    ['Craft & Structure', 'The word "inevitable" most nearly means:', ['unavoidable', 'optional', 'unlikely', 'accidental'], 0],
    ['Craft & Structure', 'The word "benign" most nearly means:', ['harmless', 'dangerous', 'bitter', 'loud'], 0],
    ['Craft & Structure', 'The word "arduous" most nearly means:', ['difficult and tiring', 'effortless', 'brief', 'entertaining'], 0],
    ['Expression of Ideas', 'Which transition word best introduces a contrasting claim?', ['however', 'moreover', 'consequently', 'similarly'], 0],
    ['Craft & Structure', 'The word "foster" most nearly means:', ['encourage and nurture', 'prohibit', 'neglect', 'dismantle'], 0],
    ['Standard English Conventions', 'Choose the correct tense: By next June, she ___ completed her research thesis.', ['will have', 'will has', 'will had', 'will having'], 0],

    /* Hard 37–54 */
    ['Standard English Conventions', 'Which sentence contains a misplaced modifier?', ['The student read the article on genetics sitting on the bus.', 'Sitting on the bus, the student read the article on genetics.', 'While riding the bus, the student read the genetics article.', 'The student, who sat on the bus, read the article.'], 0],
    ['Craft & Structure', 'Text: "While solar adoption surged 40% in 2025, grid storage lagged behind." The author’s tone is best described as:', ['objective', 'hostile', 'playful', 'nostalgic'], 0],
    ['Craft & Structure', 'Text: "If we expect cities to stay livable, we must rethink transit." The author uses "we" mainly to:', ['involve the reader in shared responsibility', 'exclude policymakers', 'describe a private lab team', 'mock urban planners'], 0],
    ['Information & Ideas', 'Text: "This report outlines three coral restoration methods and compares their survival rates." The main purpose is to:', ['inform and compare', 'entertain with fiction', 'criticize divers', 'sell equipment'], 0],
    ['Craft & Structure', 'The word "meticulous" most nearly means:', ['extremely careful about details', 'hasty', 'indifferent', 'boastful'], 0],
    ['Craft & Structure', 'The word "prolific" most nearly means:', ['highly productive', 'inactive', 'hesitant', 'narrow'], 0],
    ['Information & Ideas', 'Because the sample size was large and randomized, reviewers concluded the study’s methodology was ___.', ['sound', 'flawed', 'trivial', 'biased'], 0],
    ['Craft & Structure', 'The word "consensus" most nearly means:', ['general agreement', 'heated dispute', 'minor detail', 'strict decree'], 0],
    ['Information & Ideas', 'The policy argument appears ___ because it relies on two untested economic assumptions.', ['weak', 'airtight', 'exhaustive', 'empirical'], 0],
    ['Craft & Structure', 'The word "extol" most nearly means:', ['praise enthusiastically', 'criticize harshly', 'overlook', 'restrict'], 0],
    ['Craft & Structure', 'The word "cynical" most nearly means:', ['distrustful of motives', 'optimistic', 'generous', 'naive'], 0],
    ['Craft & Structure', 'The word "implicit" most nearly means:', ['implied without being stated directly', 'explicitly written', 'contradicted', 'irrelevant'], 0],
    ['Craft & Structure', 'The phrase "in light of" in academic writing means:', ['considering', 'ignoring', 'opposing', 'replacing'], 0],
    ['Craft & Structure', 'The word "augment" most nearly means:', ['increase or add to', 'diminish', 'eliminate', 'postpone'], 0],
    ['Information & Ideas', 'Text: "Earlier models assumed uniform ocean warming, yet deep-sea sensors reveal stark regional differences." What does this imply?', ['Earlier models oversimplified regional ocean patterns', 'Deep-sea sensors are unreliable', 'Oceans are cooling everywhere', 'Uniform warming was confirmed'], 0],
    ['Expression of Ideas', 'Text: "The prototype passed every stress test, ___ it remained too heavy for commercial flight." Best conjunction:', ['yet', 'because', 'so', 'moreover'], 0],
    ['Craft & Structure', 'The word "profound" most nearly means:', ['deep and significant', 'superficial', 'ordinary', 'brief'], 0],
    ['Standard English Conventions', 'Text: "Neither the lead researcher nor her assistants ___ willing to publish unverified data." Correct verb:', ['were', 'was', 'is', 'has been'], 0]
  ];

  /* 54 unique Math questions ordered progressively: 1–18 Easy, 19–36 Medium, 37–54 Hard */
  const satMathRaw = [
    /* Easy 1–18 */
    ['Algebra', 'If 4x + 5 = 21, what is x?', ['4', '5', '3', '6'], 0],
    ['Problem-Solving & Data', 'A $50 jacket is 20% off. What is the sale price?', ['$40', '$45', '$35', '$30'], 0],
    ['Algebra', 'What is the slope of the line y = 3x - 7?', ['3', '-7', '7', '-3'], 0],
    ['Geometry & Trig', 'What is the area of a circle with radius r = 5?', ['25π', '10π', '5π', '50π'], 0],
    ['Algebra', 'If f(x) = 2x + 3, what is f(4)?', ['11', '8', '14', '9'], 0],
    ['Problem-Solving & Data', 'What is the arithmetic mean of 2, 4, 6, and 8?', ['5', '4', '6', '8'], 0],
    ['Geometry & Trig', 'A right triangle has legs 3 and 4. What is its hypotenuse?', ['5', '6', '7', '4.5'], 0],
    ['Algebra', 'If 2x - 3 = 7, what is x?', ['5', '4', '3', '2'], 0],
    ['Problem-Solving & Data', 'What is the median of 1, 3, 5, 7, 9?', ['5', '3', '7', '4.5'], 0],
    ['Algebra', 'If y = 2x and x = 3, what is y?', ['6', '5', '3', '9'], 0],
    ['Geometry & Trig', 'The interior angles of any triangle sum to:', ['180°', '360°', '90°', '270°'], 0],
    ['Problem-Solving & Data', 'A car travels at 60 mph for 2 hours. Total distance?', ['120 mi', '30 mi', '60 mi', '90 mi'], 0],
    ['Geometry & Trig', 'What is the area of a rectangle with sides 4 and 7?', ['28', '11', '22', '14'], 0],
    ['Problem-Solving & Data', 'What is 15% of 200?', ['30', '15', '20', '45'], 0],
    ['Algebra', 'If 5x - 2 = 13, what is x?', ['3', '2', '4', '5'], 0],
    ['Problem-Solving & Data', 'What is the mode of {1, 2, 2, 3, 4}?', ['2', '1', '3', '2.4'], 0],
    ['Geometry & Trig', 'What is the area of a triangle with base 6 and height 4?', ['12', '24', '10', '8'], 0],
    ['Problem-Solving & Data', 'What is 25% of 80?', ['20', '15', '25', '30'], 0],

    /* Medium 19–36 */
    ['Advanced Math', 'Solve x² - 9 = 0 for all real values of x:', ['±3', '3 only', '±9', '0'], 0],
    ['Advanced Math', 'If 2^x = 8, what is x?', ['3', '2', '4', '1'], 0],
    ['Advanced Math', 'Factor completely: x² + 5x + 6', ['(x + 2)(x + 3)', '(x + 1)(x + 6)', '(x - 2)(x - 3)', '(x + 5)(x + 1)'], 0],
    ['Problem-Solving & Data', 'Probability of rolling a 3 on a fair six-sided die:', ['1/6', '1/3', '1/2', '1/4'], 0],
    ['Advanced Math', 'Simplify (x³)(x²):', ['x⁵', 'x⁶', 'x⁹', 'x'], 0],
    ['Algebra', 'If a = 2 and b = 3, what is a² + b²?', ['13', '11', '25', '10'], 0],
    ['Geometry & Trig', 'Distance between (0, 0) and (3, 4) in the xy-plane:', ['5', '7', '4', '3.5'], 0],
    ['Advanced Math', 'If the discriminant b² - 4ac > 0, the quadratic has:', ['2 distinct real roots', '1 real root', 'no real roots', 'infinite roots'], 0],
    ['Algebra', 'Solve |x| = 5:', ['±5', '5 only', '-5 only', '0'], 0],
    ['Advanced Math', 'Solve x² - 16 = 0:', ['±4', '4 only', '±16', '0'], 0],
    ['Geometry & Trig', 'A right triangle has legs 5 and 12. Hypotenuse =', ['13', '12', '14', '15'], 0],
    ['Advanced Math', 'If 3^x = 27, what is x?', ['3', '2', '4', '9'], 0],
    ['Advanced Math', 'Factor x² - 4:', ['(x - 2)(x + 2)', '(x - 4)(x + 4)', '(x - 2)²', '(x + 2)²'], 0],
    ['Advanced Math', 'Simplify (x⁴) / (x²) for x ≠ 0:', ['x²', 'x⁶', 'x⁸', 'x'], 0],
    ['Geometry & Trig', 'Distance between (0, 0) and (6, 8):', ['10', '11', '9', '14'], 0],
    ['Geometry & Trig', 'Sum of interior angles of a convex quadrilateral:', ['360°', '180°', '540°', '270°'], 0],
    ['Advanced Math', 'If discriminant b² - 4ac = 0, how many real solutions exist?', ['1 real root', '2 distinct real roots', '0 real roots', 'infinite roots'], 0],
    ['Advanced Math', 'Factor x² + 7x + 12:', ['(x + 3)(x + 4)', '(x + 2)(x + 6)', '(x + 1)(x + 12)', '(x - 3)(x - 4)'], 0],

    /* Hard 37–54 */
    ['Algebra', 'System: x + y = 10 and 2x - y = 5. What is x?', ['5', '4', '6', '3'], 0],
    ['Advanced Math', 'If f(x) = x² - 4x + 7, what is the minimum value of f(x)?', ['3', '7', '2', '4'], 0],
    ['Geometry & Trig', 'In a right triangle, sin(θ) = 3/5. What is cos(θ) for acute θ?', ['4/5', '3/4', '5/4', '2/5'], 0],
    ['Advanced Math', 'What is the sum of the solutions to x² - 7x + 10 = 0?', ['7', '-7', '10', '3'], 0],
    ['Algebra', 'Line A has slope 2. What is the slope of a line perpendicular to A?', ['-1/2', '1/2', '-2', '2'], 0],
    ['Geometry & Trig', 'Circle equation (x - 3)² + (y + 2)² = 49. What is its radius?', ['7', '49', '3', '14'], 0],
    ['Problem-Solving & Data', 'A price increases by 20%, then decreases by 20%. Net change?', ['-4%', '0%', '+4%', '-2%'], 0],
    ['Advanced Math', 'If 2^(x+1) = 32, what is x?', ['4', '5', '3', '6'], 0],
    ['Problem-Solving & Data', 'Two fair coins are tossed. Probability of at least one head?', ['3/4', '1/2', '1/4', '2/3'], 0],
    ['Advanced Math', 'If log₁₀(x) = 3, what is x?', ['1000', '30', '100', '300'], 0],
    ['Geometry & Trig', 'Convert π/3 radians to degrees:', ['60°', '45°', '90°', '120°'], 0],
    ['Algebra', 'For what value of k does 2x + ky = 8 have no solution with x + 3y = 5?', ['6', '3', '2', '-6'], 0],
    ['Advanced Math', 'Vertex of parabola y = 2(x - 4)² - 5 is at:', ['(4, -5)', '(-4, -5)', '(4, 5)', '(2, -5)'], 0],
    ['Geometry & Trig', 'Right triangle with legs 8 and 15. What is tan of angle opposite 8?', ['8/15', '15/8', '8/17', '15/17'], 0],
    ['Problem-Solving & Data', 'If the average of 5 numbers is 14, and four of them sum to 52, the 5th is:', ['18', '16', '14', '20'], 0],
    ['Advanced Math', 'If g(x) = (x + 1)/(x - 2), for which x is g(x) undefined?', ['2', '-1', '0', '-2'], 0],
    ['Geometry & Trig', 'Volume of a cylinder with radius 3 and height 5:', ['45π', '15π', '30π', '75π'], 0],
    ['Advanced Math', 'If x + 1/x = 4, what is x² + 1/x²?', ['14', '16', '12', '18'], 0]
  ];

  PUT.data.sat = {
    rw: PUT.prepareBank(
      satRwRaw.map((q, i) => ({
        domain: q[0],
        level: i < 18 ? '🟢 Easy' : i < 36 ? '🟡 Medium' : '🔴 Hard',
        q: `R&W #${i + 1}: ${q[1]}`,
        opts: q[2],
        a: q[3]
      })),
      101
    ),
    math: PUT.prepareBank(
      satMathRaw.map((q, i) => ({
        domain: q[0],
        level: i < 18 ? '🟢 Easy' : i < 36 ? '🟡 Medium' : '🔴 Hard',
        q: `Math #${i + 1}: ${q[1]}`,
        opts: q[2],
        a: q[3]
      })),
      202
    )
  };
})(window.PUT);
