export const cases = [
  {
    id: 1,
    title: 'The Museum Heist',
    difficulty: 'Easy',
    description: 'A priceless diamond has been stolen from the city museum.',
    caseDate: '2024-06-12',
    scenario: 'The precious Hope Diamond was stolen from the museum last night. Security footage shows the theft occurred between 10 PM and 11 PM. Three suspects were in the building at the time.',
    clues: [
      'The display case shows no signs of forced entry - the lock was opened with a key.',
      'A security guard was found unconscious near the artifact room with a bruise on their head.',
      'Fingerprints found on the glass case match the curator.',
      'An expensive perfume bottle was found near the crime scene - brand worn by the cleaning lady.',
      'The night security system was disabled 30 minutes before the theft.',
      'CCTV footage shows the curator entering the artifact room with a key card.',
      'The curator has a history of gambling debts totaling $500,000.',
      'A ransom note was found demanding $2 million for the diamond\'s return.'
    ],
    suspects: [
      {
        name: 'Dr. James Curator',
        motive: 'Deep gambling debts and financial troubles',
        alibi: 'Claims to have been in the office reviewing paperwork'
      },
      {
        name: 'Maria Cleaning Lady',
        motive: 'Needs money for medical bills',
        alibi: 'Says she was cleaning the east wing'
      },
      {
        name: 'Tom Security Guard',
        motive: 'Unknown - found unconscious at the scene',
        alibi: 'Claims someone attacked him from behind'
      }
    ],
    culprit: 'Dr. James Curator',
    solution: 'Dr. James Curator was the thief. He used his key card and knowledge of the security system to disable it. He rendered the security guard unconscious, stole the diamond, and planted the curator\'s fingerprints to misdirect. His gambling debts were the primary motive.'
  },
  {
    id: 2,
    title: 'The Poisoned Dinner',
    difficulty: 'Medium',
    description: 'A wealthy businessman dies mysteriously at his dinner party.',
    caseDate: '2024-06-13',
    scenario: 'Victor Sterling, a billionaire tech mogul, died during his exclusive dinner party. Symptoms suggest poisoning. Twelve guests were present, but only four had access to his private wine glass.',
    clues: [
      'The victim showed symptoms of cyanide poisoning.',
      'His private wine glass contained trace amounts of bitter almond scent.',
      'The victim\'s business partner, Elena, recently lost a $50M deal to Victor.',
      'The chef was the only person who handled the victim\'s glass before dinner.',
      'Victor\'s ex-wife was spotted near the wine cellar just before dinner.',
      'Security footage is missing from 6 PM to 7 PM.',
      'The victim\'s will was recently changed, leaving everything to his charity.',
      'Traces of the poison were found in the chef\'s kitchen drawer.',
      'The victim\'s secretary revealed he was planning to fire Elena and go to law enforcement about fraud.',
      'The chef has a sick daughter and medical bills exceeding $200,000.'
    ],
    suspects: [
      {
        name: 'Elena Business Partner',
        motive: 'Lost a major deal and faced financial ruin',
        alibi: 'Arrived just before dinner, stayed in the main room'
      },
      {
        name: 'Marie Chef',
        motive: 'Financial desperation and debts',
        alibi: 'Was in the kitchen preparing the meal'
      },
      {
        name: 'Lisa Ex-wife',
        motive: 'Revenge for divorce settlement',
        alibi: 'Was in the drawing room with witnesses'
      }
    ],
    culprit: 'Marie Chef',
    solution: 'The chef, Marie, poisoned the victim\'s wine glass. Desperate for money to save her daughter\'s life, she was manipulated by Elena who promised to pay her if she eliminated Victor. The poison (cyanide) was placed in the wine just before it was served.'
  },
  {
    id: 3,
    title: 'The Missing Heirloom',
    difficulty: 'Hard',
    description: 'A centuries-old family heirloom vanishes from a locked vault.',
    caseDate: '2024-06-14',
    scenario: 'The Ashford family\'s priceless ruby necklace, stored in a high-security vault for decades, has disappeared. Only three people have the vault combination, and no signs of forced entry were found. This is an inside job.',
    clues: [
      'The vault was last opened 48 hours ago by the family patriarch.',
      'Security cameras recorded normal activity - no suspicious behavior detected.',
      'The heirloom was insured for $5 million but recently increased to $10 million.',
      'The youngest family member urgently needs $3 million for business startup.',
      'A jewelry appraiser visited the mansion two weeks ago to assess the collection.',
      'The butler has worked for the family for 30 years with an impeccable record.',
      'Dust patterns inside the vault suggest the necklace was removed recently, not decades ago.',
      'The estate manager recently refinanced the mansion with unusual clauses requiring the heirloom as collateral.',
      'A hidden jewelry mold was discovered in the appraiser\'s studio that matches the necklace.',
      'Security footage shows the patriarch entering the vault at an unusual hour last night.',
      'The patriarch has been diagnosed with early-stage Alzheimer\'s and is showing signs of confusion.',
      'The estate manager\'s daughter attends the same university as the appraiser.'
    ],
    suspects: [
      {
        name: 'Lord Edmund Patriarch',
        motive: 'Possible confusion due to illness - may have removed it unknowingly',
        alibi: 'Cannot remember his movements clearly'
      },
      {
        name: 'Robert Estate Manager',
        motive: 'Financial interests tied to the collateral clause',
        alibi: 'Was home with family, unwitnessed'
      },
      {
        name: 'Thomas Appraiser',
        motive: 'Greed - discovered the necklace\'s location and value',
        alibi: 'Was at his studio, working alone'
      }
    ],
    culprit: 'Robert Estate Manager',
    solution: 'The estate manager orchestrated the theft. He worked with the appraiser to create a replica and replaced the original. The patriarch\'s Alzheimer\'s and his confusion made him the perfect scapegoat. The collateral clause gave the manager financial motive to steal and potentially claim insurance fraud.'
  }
];
