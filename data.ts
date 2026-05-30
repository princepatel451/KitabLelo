import { Book, User, Conversation, OrderItem } from './types';

export const mockUsers: Record<string, User> = {
  alexRivera: {
    id: 'alexRivera',
    name: 'Alex Rivera',
    role: 'Verified Student',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA75BXQjqkJm5PFHVQNgYWOeRVp4t0cOVsQB-vBt_vqZEEnawWrR5xDIVbab_gean7ZNDEcoNv5nCvyCgDRVV4VFuIWuEukA6i3GEd6fasueusDt_05NNgnbKUvTE3zELc9pWmHCKmaTgLeuPD5xHFIfKotl_jtFq5JTyNMZBYw6ax_n2wHToeFg5YxP2I1_Ngo7xnRAVP-icOCMd0VUA8RczydCakf1fkNdwL31J-NAOGK1LyYOmvtIyOH6r6PQszWKTo3oKvBgM8',
    rating: 4.8,
    salesCount: 19,
    isVerified: true,
    school: 'Stanford University'
  },
  jordanChen: {
    id: 'jordanChen',
    name: 'Jordan Chen',
    role: 'Verified Student',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-bJfWdbGQoPb80-hpXss9Oco-amMnOGJK-1z-jYA32ZcDKzpx78SDYpzRxNrYraVJc0Aw-tGC_0cwzE9lrAVoBXCjJQbNJ9UF9W_f_ZWQHTLkg_5K_4grNSPPMN4ogftAIAxJ96C9Qr570I_PpaBKa_JwpwYzL7v58Np0oF9FRbj7mARSNJAXysFcHzo_r-Dm24SRehH3dMdRO7mnu8cQxzD08YhQD6Wi_iA6NJUvQcfS06b1ia4KPd1bZ88oM5diilWki4I2P7g',
    rating: 4.7,
    salesCount: 8,
    isVerified: true,
    school: 'Stanford University'
  },
  sarahMiller: {
    id: 'sarahMiller',
    name: 'Sarah Miller',
    role: 'Active Seller',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDzh7ThK8ifzPRyvnBJEhtfN6Zvp19dy3CHCZLrkYArONW_0qIgvJP4Nbfysb8SnxyVzMVnX98XwEpGvJHh49VIfbpSHf2--AwWka_Lhbi6hDXnbkAXYyeTD9y3yt-r49xYpjvqgeYvuTOrdUwUoj6OKcEbOKq3p8E6qHwAwv0SV_OcwNcgsb9cYamJLZQl2P6u9bMrW0WwKsfUpwj2RfVLhtEZtAJcSt8_zPo9wYxGaZgJNCHPtTYkelHXfCWHn3ZnBO2Z4---on0',
    rating: 4.9,
    salesCount: 34,
    isVerified: false,
    school: 'Stanford University'
  },
  alexLee: {
    id: 'alexLee',
    name: 'Alex Lee',
    role: 'Senior, Economics Dept.',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFivjvA2GKGCjd2TI2hZQ1BVNl5nEztDbwKvxbS3Jfz8c0HV4_VGIBORO-vONNwk8Xtd8aiHIVXLHpnqXdqa76Jl6njSmY3e65OYpWkLiDDUdC7Q9Mh9bDpnwYpUlgsKd76PkjHHVkaT5YH68qUuFPbqgBGk6jcs6k6CFQywRcyQZ-5T-2xLOos8MfNGwfDyUSiPB_IZTGUKEF1lMUOlTz8bwyJcO1PtgtWyrhc3TMdWICXp4hkcrjkfRP_n8ygL7u2w5opudL6fk',
    rating: 4.9,
    salesCount: 12,
    isVerified: true,
    school: 'Stanford University'
  },
  sarahChen: {
    id: 'sarahChen',
    name: 'Sarah Chen',
    role: 'Verified Student',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDzh7ThK8ifzPRyvnBJEhtfN6Zvp19dy3CHCZLrkYArONW_0qIgvJP4Nbfysb8SnxyVzMVnX98XwEpGvJHh49VIfbpSHf2--AwWka_Lhbi6hDXnbkAXYyeTD9y3yt-r49xYpjvqgeYvuTOrdUwUoj6OKcEbOKq3p8E6qHwAwv0SV_OcwNcgsb9cYamJLZQl2P6u9bMrW0WwKsfUpwj2RfVLhtEZtAJcSt8_zPo9wYxGaZgJNCHPtTYkelHXfCWHn3ZnBO2Z4---on0',
    rating: 5.0,
    salesCount: 4,
    isVerified: true,
    school: 'State University'
  },
  jordanSmith: {
    id: 'jordanSmith',
    name: 'Jordan Smith',
    role: 'Active Seller',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-bJfWdbGQoPb80-hpXss9Oco-amMnOGJK-1z-jYA32ZcDKzpx78SDYpzRxNrYraVJc0Aw-tGC_0cwzE9lrAVoBXCjJQbNJ9UF9W_f_ZWQHTLkg_5K_4grNSPPMN4ogftAIAxJ96C9Qr570I_PpaBKa_JwpwYzL7v58Np0oF9FRbj7mARSNJAXysFcHzo_r-Dm24SRehH3dMdRO7mnu8cQxzD08YhQD6Wi_iA6NJUvQcfS06b1ia4KPd1bZ88oM5diilWki4I2P7g',
    rating: 4.5,
    salesCount: 15,
    isVerified: true,
    school: 'Stanford University'
  }
};

export const mockBooks: Book[] = [
  {
    id: 'book1',
    title: 'Advanced Macroeconomics: A Modern Approach',
    author: 'David Romer',
    edition: '5th Edition',
    price: 45.00,
    originalPrice: 120.00,
    conditionRating: 9.0,
    conditionText: 'Excellent',
    category: 'Economics',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCR5nwwhRgt8j1r8Gq6yhXXCubSgvkeD6LgCnZj7SWtXxmhOyALH6jflzOXRQOnw17KhIt53HyKcNazMM9rV2bizQ97qvlbkE_9Q6WXzO-6D3CftrWbopf7RHaq1aLpxNcuT9AW_yL_AWmiGum-m3mgicu_C87lQnEfShVa3eaQjBczxO1dJVWIXfkfo8aIyp17j-kyLmbRTVSNvPGvMjPnUW97mL9umRegbe9UWWi8UmKsfvgAco9s2P2q9DJs3RcmuqpjzyMs89s',
    seller: mockUsers.alexLee,
    distance: '0.2 miles away',
    description: 'I used this book for ECO401 last semester. It\'s in fantastic shape with absolutely no highlighting or pen marks. The spine is unbroken, and the cover only has very minor scuffing at the corners. This is the 5th Edition which is required for most upper-level macro courses this year. Great way to save over 60% compared to the bookstore price.',
    resalePotential: 'High demand item. Historical data suggests you can resell this for $35-40 next semester.',
    courseMatch: 'Verified match for ECO401, ECO402, and MBA Core Economics modules.',
    publishYear: 2019
  },
  {
    id: 'book2',
    title: 'Advanced Organic Chemistry',
    author: 'Francis A. Carey',
    edition: '5th Edition',
    price: 45.00,
    originalPrice: 140.00,
    conditionRating: 9.0,
    conditionText: 'Excellent',
    category: 'Chemical Engineering',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqSFFUKEOtD74D46RRZXs5Oa8hFhaEvJxe6Klm-R3zcyQrzYzGGPrJPVnj-U12yyfxlYwWPhYHP2JCB0jI-_-db-j9MO6O7T0kaXJK7hZbBoroRdDp5v3EwzZtXvM5PNxe5jodyx4YLdr2z6NWe6YJYAxB5gyLgAKlPPVGvnqbRiwqOZ3cWytmD1cybxT_5Oq_JsVF-Go788nAEDqfyCcx_hOxHa1uJdLEc8su8uMOW5sdUrHkA4Tbfs9c5Bi6JEbzzwJ4h-NLSKw',
    seller: mockUsers.alexRivera,
    distance: '2km away',
    description: 'Perfect for Advanced Organic Chemistry modules. It has very minimal hand notes in Chapter 3, but the rest of the book is completely pristine and looks brand new.',
    resalePotential: 'Active chemistry textbook required for fall term. Easy resell of $35+.',
    courseMatch: 'Verified match for CHEM201 & CHEM202 semesters 1 & 2.',
    publishYear: 2021
  },
  {
    id: 'book3',
    title: 'Gray\'s Anatomy for Students',
    author: 'Drake, Vogl, Mitchell',
    edition: '4th Edition',
    price: 82.00,
    originalPrice: 165.00,
    conditionRating: 7.0,
    conditionText: 'Very Good',
    category: 'Medical',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArGiScAbmfK1v2FGzXPgkwPXLMMNAmZn-bXU5sPyt8jFAFUNog1JdSjf69zpyg46WI_wSiH5wKQfklANr_DHIy3Znv5TMEWUiTWZWyv6i3VR0F7CGPoGX_pK6xwZqgNucZqffX4HN579a4oFW1y87wAZ_60Gcjr3dJtBjm0Cszb002216Tqo5uVfNey5LO9L_090Bp4SV6vD1X2-3G8GFb0yt5FO_sniS9tYzmvcnRJVqySlQ1GtKjHXq8QRZsAmShfXqhtutRf58',
    seller: mockUsers.jordanChen,
    distance: '0.5km away',
    description: 'Excellent textbook with high resolution illustrations. Some pencil drawings/underlines near clinical anatomy modules, but easily erasable.',
    resalePotential: 'Standard recommended book for med students. Stable value.',
    courseMatch: 'Verified match for ANAT301 Anatomy for Surgeons.',
    publishYear: 2020
  },
  {
    id: 'book4',
    title: 'Principles of Physics',
    author: 'Halliday & Resnick',
    edition: '10th Edition',
    price: 35.00,
    originalPrice: 95.00,
    conditionRating: 10.0,
    conditionText: 'New',
    category: 'Engineering',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCPo4RlxjoSpFf88rw4faf-1vpZezylz-C7Muw8s5Inn1rFs88RLlLoEzoHAOi6iGyTRaiNCdXzA_sRBg6DJH8OlfURJB1WL78Rjf634GftXiINDCVf27x-sWogkh_zPE4OYnixCy-ZCHt8GrIsj_kd0ipL1hBuyDmbBGJ7JJEq281zUHDwdZcJNc2mVNboM89d5GVaA8aRU6N4v-TdKBJFMBRTSGtDav5lCiPV4w_M05qbWmI1GTABBrbmcVUkRJuyls9vpn97F4',
    seller: mockUsers.sarahMiller,
    distance: '5km away',
    description: 'Completely unread, shrink-wrap was removed but never used layout because I dropped the double major. Comes with unused student portal access code!',
    resalePotential: 'Highest demand introductory textbook. Zero depreciation.',
    courseMatch: 'Verified match for PHYS101 Classical Mechanics and PHYS150.',
    publishYear: 2022
  },
  {
    id: 'book5',
    title: 'Principles of Economics',
    author: 'N. Gregory Mankiw',
    edition: '9th Edition',
    price: 28.00,
    originalPrice: 110.00,
    conditionRating: 8.0,
    conditionText: 'Very Good',
    category: 'Economics',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGV6cCACfJLPQmJaiQbBgveLBO692_CpAgEHDVzY2vKWcQHeVFUC6o-9hGfu2kn8T6KQKGr66y96cH-B7clLkzAl7pWn56sqtl4vza0X_VQOWNmC5TjSt_orJ614yBm0yAtT3Ynsfh2Azvo2DhMebN9V8ekl_1kpXbkSfCPOW419oijZhqrFdXLeQGblrl29s8szuTnsteMG1VpFRMqcHVkIefUKKs4r4RknMR7XkqSswKNee7E9Ih5d3Xc4mM_KetabNSp_IVL_8',
    seller: mockUsers.alexLee,
    distance: '1.2km away',
    description: 'Perfect companion for introductory micro and macroeconomics. Covers the fundamental supply & demand curves clearly. Good condition with slightly creased front cover.',
    resalePotential: 'Extremely high volume item, sold in hundreds of classes.',
    courseMatch: 'Verified match for ECON101 and Intro to Economics.',
    publishYear: 2020
  },
  {
    id: 'book6',
    title: 'Calculus: Early Transcendentals',
    author: 'James Stewart',
    edition: '8th Edition',
    price: 55.00,
    originalPrice: 135.00,
    conditionRating: 9.0,
    conditionText: 'Excellent',
    category: 'Engineering',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqSFFUKEOtD74D46RRZXs5Oa8hFhaEvJxe6Klm-R3zcyQrzYzGGPrJPVnj-U12yyfxlYwWPhYHP2JCB0jI-_-db-j9MO6O7T0kaXJK7hZbBoroRdDp5v3EwzZtXvM5PNxe5jodyx4YLdr2z6NWe6YJYAxB5gyLgAKlPPVGvnqbRiwqOZ3cWytmD1cybxT_5Oq_JsVF-Go788nAEDqfyCcx_hOxHa1uJdLEc8su8uMOW5sdUrHkA4Tbfs9c5Bi6JEbzzwJ4h-NLSKw',
    seller: mockUsers.jordanChen,
    distance: '3.1km away',
    description: 'Stewart calculus textbook. In pristine shape, used for math sequence 51, 52 and 53. Buy this one and use it on multiple terms.',
    resalePotential: 'Required book across math departmental sequences.',
    courseMatch: 'Verified match for MATH19-20-21 and MATH51 series.',
    publishYear: 2018
  },
  {
    id: 'book7',
    title: 'Robbins Basic Pathology',
    author: 'Kumar, Abbas, Aster',
    edition: '10th Edition',
    price: 40.00,
    originalPrice: 125.00,
    conditionRating: 6.0,
    conditionText: 'Good',
    category: 'Medical',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrhG5LOei-ujEmVSjVgQHc-vuUNJrET4O42hddegNghPFBPB1KPx7klzMtlq4g5ee7ksMBJbAWZcfbrO7FJLPHfyE4BPvA5MDvsPF1TvSJUFw53ptp1aVDhXWBguOavCewolh5Z0aU7Aso8iVpKhPe6g9vFt0pxOb5q1QtyFq5i_VT_uu70RWEgCJECKnvHPyKqGXla9G9VItTW0uyJWCA1laAQi6s-vDAlhA0aqZc8nifhFrmThKSRwHGZ_MAv-L7hCqWbvn0H9Y',
    seller: mockUsers.sarahMiller,
    distance: '0.8km away',
    description: 'Used helper book for second year med student pathology modules. Cover is slightly worn but all content, images and slides are entirely readable.',
    resalePotential: 'Decent, will hold value for lower divisions.',
    courseMatch: 'Verified match for PATHO210 Basic Path.',
    publishYear: 2017
  },
  {
    id: 'book8',
    title: 'Fundamentals of Engineering',
    author: 'Lindeburg',
    edition: '3rd Edition',
    price: 60.00,
    originalPrice: 150.00,
    conditionRating: 9.5,
    conditionText: 'Excellent',
    category: 'Engineering',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCPo4RlxjoSpFf88rw4faf-1vpZezylz-C7Muw8s5Inn1rFs88RLlLoEzoHAOi6iGyTRaiNCdXzA_sRBg6DJH8OlfURJB1WL78Rjf634GftXiINDCVf27x-sWogkh_zPE4OYnixCy-ZCHt8GrIsj_kd0ipL1hBuyDmbBGJ7JJEq281zUHDwdZcJNc2mVNboM89d5GVaA8aRU6N4v-TdKBJFMBRTSGtDav5lCiPV4w_M05qbWmI1GTABBrbmcVUkRJuyls9vpn97F4',
    seller: mockUsers.alexRivera,
    distance: '4.2km away',
    description: 'Ultimate review textbook for the FE civil or mechanical examinations. Kept in clean wrapper sleeve, so absolutely zero highlight markings.',
    resalePotential: 'Extremely popular for graduate engineers taking licensing.',
    courseMatch: 'Verified match for Engineering licensing exams.',
    publishYear: 2021
  },
  {
    id: 'book9',
    title: 'Financial Accounting',
    author: 'Kimmel, Weygandt, Kieso',
    edition: '11th Edition',
    price: 32.00,
    originalPrice: 115.00,
    conditionRating: 8.5,
    conditionText: 'Very Good',
    category: 'Commerce',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCM2EWlGZlG0FXiMCr4skMPf8LEAogI33CtUNp3cwxBZK6iMGEfZrt0iZPxhuCxn_sNFu9XrUyJCTw7pKyuA3Lv-QD6F9nSRZXC7TAv2Xjzr_WtnrZqiLXyvr6XCaBu5jXexWH2mcDHXUlgeMlBf8nAsiloWG7J63MwPYtUbDVpmqYQbLVXZvcBfUWA2v358on2fYN4QzApAugsS0OYM0YOW_MlRAFHu42PiGUNUl7-QBNSvqiz3LUbyQTHi8NfNJzR54xR2QiC6d8',
    seller: mockUsers.jordanSmith,
    distance: '1.9km away',
    description: 'Excellent textbook for financial principles. Clear layout with spreadsheets, problem sheets. Required for first semester commerce students.',
    resalePotential: 'Decent introductory commerce textbook demand.',
    courseMatch: 'Verified match for ACCT100 general principles.',
    publishYear: 2020
  },
  {
    id: 'book10',
    title: 'Business Law Today',
    author: 'Miller',
    edition: '12th Edition',
    price: 28.00,
    originalPrice: 130.00,
    conditionRating: 8.0,
    conditionText: 'Very Good',
    category: 'Commerce',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmJZ2RNvc66Uq1LpKCSRe-9_xeN2AOanbqdJ_OqiQFWPYDHnwycEiI8X65aeG2Oc9CXwsz9lQBrt9vl_A_yC67KGVIa-M44T-The96Kl4t1RK1re7wcE7e58Hwr7ZUxFSmvAOvWgKY95Hr-Wf3n-eeNrKJLVEA3ybLGK9r3T46cGtR__jpbpCPeyK6sTBSQ7GS0zbNfu3r75dixrxsYlyrL-tPMSa-WxFGeapHlCWUv2H_QaGW_pJEWtn-URif6LArw7hqnHC-IIQ',
    seller: mockUsers.jordanSmith,
    distance: '1.2 miles away',
    description: 'Brief text covers standard commerce rules, liability, intellectual property, contract laws. Kept on leather desk, no cover scratches.',
    resalePotential: 'Moderate demand across business divisions.',
    courseMatch: 'Verified match for LAW210 Commercial Contracts.',
    publishYear: 2021
  },
  {
    id: 'book11',
    title: 'Principles of Marketing',
    author: 'Kotler & Armstrong',
    edition: '17th Edition',
    price: 22.00,
    originalPrice: 105.00,
    conditionRating: 7.0,
    conditionText: 'Very Good',
    category: 'Commerce',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAcQ-GoWsvkRC62rxdefBwaHncPMvAgKyRRQDbgcRmCzFWuqr78R5AGiImX40_rZVH1_SkqCP1bs8P5biSVPRammBh8_GdoKp5TkAkb-zpYDs41j3l-12oSoVOf3vE9xr2qq3kU-U9IbZNmRk3OgFRq0lb3Dlv-ZwRU2syWTNj6Y0gPpbimzmsLmE3LbderqGrI8UicSs9LesMAxo3kw3Ysa9TBOjbA7R3vAn2qQJcu8C8yV35qcWJ-64dlxSVRgGOtmLxaw2jwjy4',
    seller: mockUsers.alexRivera,
    distance: '0.8 miles away',
    description: 'Highlighting in neon yellow on several pages. Case studies are untouched and pristine.',
    resalePotential: 'Highly standard business marketing reading.',
    courseMatch: 'Verified match for MKTG110.',
    publishYear: 2019
  },
  {
    id: 'book12',
    title: 'Organic Chemistry',
    author: 'Wade & Simek',
    edition: '9th Edition',
    price: 45.00,
    originalPrice: 135.00,
    conditionRating: 10.0,
    conditionText: 'New',
    category: 'Chemical Engineering',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpMcNFv1lx2KdOFmOkbdzyC-AxqLq52Bk-0EcOmH-707KnFGby6Z0tXWAtkKcAwCgT-tFp0OhHGLkOtPgLj9nUBOWOD3Mii_YfVJeDPDefew3m8IHPx9ZjVYfNhmwvE4UIKCSrIBvnIs2JRy5xT3q122g0c-sZ42rlqujWjAnAb2UKMO2IVgBywfFN-ED-UiZJmMI2vyulyyd87-waQ-LJ-v6M_xnnA6mLP_HEhOpX5F9mtqVSPrm4NZ9A0KqCynFfO0Hu2gU7e0I',
    seller: mockUsers.alexRivera,
    distance: '1.5 miles away',
    description: 'This Wade Organic Chemistry contains extremely clear reaction mechanism summaries. Pristine bindings, absolutely scratch-free cover.',
    resalePotential: 'Highest demand Wade textbook iteration for introductory pre-med.',
    courseMatch: 'Verified match for Chem 121 pre-medical sequence.',
    publishYear: 2022
  }
];

export const mockConversations: Conversation[] = [
  {
    id: 'conv_alex',
    otherUser: mockUsers.alexRivera,
    book: mockBooks[11], // Organic Chemistry
    messages: [
      {
        id: 'msg1',
        senderId: 'alexRivera',
        text: "Hi! I'm interested in the Chemistry book. Are there many markings or highlights in the first few chapters?",
        timestamp: '2:30 PM'
      },
      {
        id: 'msg2',
        senderId: 'currentUser',
        text: 'Hey Alex! No, it\'s actually super clean. I only used it for a semester and kept it in a sleeve.',
        timestamp: '2:32 PM'
      },
      {
        id: 'msg3',
        senderId: 'alexRivera',
        text: 'That sounds great. Since I\'m picking it up on campus, would you take $45 for it? I can meet today at the library.',
        timestamp: '2:34 PM',
        isOffer: true,
        offerAmount: 45
      }
    ],
    unread: true
  },
  {
    id: 'conv_sarah',
    otherUser: mockUsers.sarahChen,
    book: mockBooks[4], // Principles of Economics
    messages: [
      {
        id: 'msg_s1',
        senderId: 'sarahChen',
        text: 'Is the access code still valid?',
        timestamp: '1h ago'
      }
    ],
    unread: false
  },
  {
    id: 'conv_jordan',
    otherUser: mockUsers.jordanSmith,
    book: mockBooks[9], // Business Law Today
    messages: [
      {
        id: 'msg_j1',
        senderId: 'currentUser',
        text: 'I can do $25 if you pick it up today.',
        timestamp: 'Yesterday'
      },
      {
        id: 'msg_j2',
        senderId: 'jordanSmith',
        text: 'Thanks! See you at the Union.',
        timestamp: 'Yesterday'
      }
    ],
    unread: false
  }
];

export const mockOrder: OrderItem = {
  id: 'order1',
  book: mockBooks[11], // Organic Chemistry Wade 9th
  orderNumber: 'CB-88219',
  estimatedDeliveryTime: 'Today, 2:45 PM',
  courierName: 'Alex Johnson',
  courierAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFivjvA2GKGCjd2TI2hZQ1BVNl5nEztDbwKvxbS3Jfz8c0HV4_VGIBORO-vONNwk8Xtd8aiHIVXLHpnqXdqa76Jl6njSmY3e65OYpWkLiDDUdC7Q9Mh9bDpnwYpUlgsKd76PkjHHVkaT5YH68qUuFPbqgBGk6jcs6k6CFQywRcyQZ-5T-2xLOos8MfNGwfDyUSiPB_IZTGUKEF1lMUOlTz8bwyJcO1PtgtWyrhc3TMdWICXp4hkcrjkfRP_n8ygL7u2w5opudL6fk',
  courierRating: 4.9,
  courierDeliveries: 124,
  deliveryLocation: 'Main Library, Level 2, Cubicle 42B',
  status: 'in_transit',
  minutesRemaining: 15,
  distanceRemaining: '0.2 miles away',
  logs: [
    {
      time: '2:30 PM',
      text: 'Alex is nearby',
      location: '0.2 miles away',
      status: 'active'
    },
    {
      time: '2:15 PM',
      text: 'Alex picked up your order',
      location: 'Student Union South',
      status: 'done'
    },
    {
      time: '2:05 PM',
      text: 'Order matched with courier',
      status: 'done'
    }
  ]
};

export const campusOptions = [
  'Stanford University',
  'UC Berkeley',
  'MIT',
  'Harvard University',
  'State University',
  'Cambridge University'
];
