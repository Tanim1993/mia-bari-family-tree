import { GalleryAlbum, PropertyItem, DocumentItem } from '../types/family';

export const INITIAL_ALBUMS: GalleryAlbum[] = [
  {
    id: 'alb1',
    title: 'Historical Miah Bari Homestead & Pond',
    titleBn: 'ঐতিহাসিক মিয়া বাড়ি ও পুকুর পাড়',
    description: 'Archive photos of Garamara Miah Bari homestead, ancestral pond, and family resting gardens.',
    descriptionBn: 'গড়ামারা গ্রামের ঐতিহ্যবাহী মিয়া বাড়ির প্রাচীন দালান, পুকুর পাড় ও পরিবেশের স্থিরচিত্র।',
    coverPhoto: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&auto=format&fit=crop&q=80',
    category: 'historical',
    privacy: 'public',
    createdAt: '2024-01-15',
    photos: [
      { id: 'p1', url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&auto=format&fit=crop&q=80', caption: 'The Front View of Miah Bari Ancestral Compound', captionBn: 'মিয়া বাড়ির প্রধান প্রবেশদ্বার ও সামনের দৃশ্য', date: '1975-04-10', location: 'Garamara, Sonagazi, Feni', taggedMemberIds: ['m11', 'm31'] },
      { id: 'p2', url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&auto=format&fit=crop&q=80', caption: 'Ancestral Pond & Green Surroundings', captionBn: 'সামনের দীঘিসম পুকুর ও ছায়ানিবিড় চত্বর', date: '1982-11-20', location: 'Garamara, Feni', taggedMemberIds: ['m31', 'm32'] }
    ]
  },
  {
    id: 'alb2',
    title: 'Grand Family Reunions & Eid Celebrations',
    titleBn: 'পারিবারিক পুনর্মিলনী ও ঈদুল ফিতর',
    description: 'Gatherings of cousins, uncles, and descendants across generations in Garamara and Dhaka.',
    descriptionBn: 'ফেনী ও ঢাকায় বিভিন্ন প্রজন্মের আত্মীয়-স্বজন ও ভাইবোনদের ঈদ ও বার্ষিক মিলনমেলা।',
    coverPhoto: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&auto=format&fit=crop&q=80',
    category: 'reunions',
    privacy: 'public',
    createdAt: '2024-03-20',
    photos: [
      { id: 'p3', url: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&auto=format&fit=crop&q=80', caption: 'Annual Miah Bari Family Reunion Gathering', captionBn: 'বার্ষিক পারিবারিক পুনর্মিলনী সম্মেলন', date: '2023-12-25', location: 'Dhaka', taggedMemberIds: ['m31', 'm32', 'm69'] },
      { id: 'p4', url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&auto=format&fit=crop&q=80', caption: 'Grandchildren Gathering in Garamara Yard', captionBn: 'বাড়ির উঠোনে নতুন প্রজন্মের হাসিমুখ', date: '2022-05-03', location: 'Garamara, Feni', taggedMemberIds: ['m65', 'm66', 'm69'] }
    ]
  },
  {
    id: 'alb3',
    title: 'Thailand Overseas Lineage Memories (1945 onwards)',
    titleBn: 'থাইল্যান্ড প্রবাসী স্বজনদের স্মৃতিকথা',
    description: 'Memories of Bazle Sobhan Chowdhury and descendants who settled in Thailand in 1945.',
    descriptionBn: '১৯৪৫ সাল থেকে ব্যাংককে স্থায়ীভাবে অবস্থান করা বজলে সোবহান চৌধুরী ও উনার উত্তরসূরিদের স্মৃতি।',
    coverPhoto: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&auto=format&fit=crop&q=80',
    category: 'travel',
    privacy: 'public',
    createdAt: '2024-04-10',
    photos: [
      { id: 'p5', url: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&auto=format&fit=crop&q=80', caption: 'Bazle Sobhan Chowdhury in Bangkok', captionBn: 'ব্যাংককে বজলে সোবহান চৌধুরী', date: '1960-08-15', location: 'Bangkok, Thailand', taggedMemberIds: ['m12', 'm37', 'm38'] }
    ]
  }
];

export const INITIAL_PROPERTIES: PropertyItem[] = [
  {
    id: 'prop1',
    name: 'Garamara Miah Bari Ancestral Homestead',
    nameBn: 'গড়ামারা ঐতিহ্যবাহী মিয়া বাড়ি (মূল ভিটা)',
    coverPhoto: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&auto=format&fit=crop&q=80',
    address: 'Miah Bari, Village: Garamara, Union: 8 No. Amirabad, Upazila: Sonagazi, District: Feni, Bangladesh',
    addressBn: 'মিয়া বাড়ি, গ্রাম: গড়ামারা, ইউনিয়ন: ৮ নং আমিরাবাদ, উপজেলা: সোনাগাজী, জেলা: ফেনী, বাংলাদেশ',
    mapLocation: 'https://maps.google.com/?q=Garamara,Sonagazi,Feni',
    description: 'The seven-generation ancestral homestead established by Sheikh Ikhtiyar Uddin. Situated amidst calm greenery and quiet peace in Sonagazi, Feni.',
    descriptionBn: 'শেখ ইখতিয়ার উদ্দিন সাহেবের হাত ধরে প্রায় ৭ পুরুষ আগে গোড়াপত্তন হওয়া আমাদের মূল পৈতৃক ভিটা। শান্ত, সবুজ আর অপার শান্তির এক ঐতিহাসিক ঠিকানা।',
    history: 'Founded by Sheikh Ikhtiyar Uddin whose forefathers hailed from Arabia. It expanded across seven generations into the major Chowdhury branches of Amirabad Union.',
    historyBn: 'আরব থেকে আগত শেখ ইখতিয়ার উদ্দিন সাহেব এই ভিটা পত্তন করেন। পরবর্তীতে উনার পৌত্র ফয়েজ মিয়ার চার সন্তান বশির, সুলতান, মাকসুদ ও অদুদ চৌধুরীদের চার শাখায় বাড়িটি বিকশিত হয়।',
    constructionYear: '1810',
    branch: 'Ikhtiyar Lineage',
    caretaker: 'Local Family Trust / Caretaker',
    caretakerBn: 'স্থানীয় পারিবারিক কল্যাণ ট্রাস্ট ও কেয়ারটেকার',
    photos: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&auto=format&fit=crop&q=80'
    ],
    documents: [],
    notes: 'The pond-side memorial garden holds the final resting place of the esteemed forefathers of Miah Bari.'
  },
  {
    id: 'prop2',
    name: 'Miah Bari Ancestral Pond & Front Memorial Garden',
    nameBn: 'মিয়া বাড়ির দীঘিসম পুকুর ও সামনের পারিবারিক গোরস্থান',
    coverPhoto: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&auto=format&fit=crop&q=80',
    address: 'Pond Side, Miah Bari, Garamara, Sonagazi, Feni',
    addressBn: 'পুকুর পাড়, মিয়া বাড়ি, গড়ামারা, সোনাগাজী, ফেনী',
    description: 'The spacious clear-water pond dug during the early generation. The front bank serves as the peaceful final resting place for the legendary figures of Miah Bari.',
    descriptionBn: 'বাড়ির প্রবেশদ্বারে অবস্থিত বিশাল দীঘিসম পুকুর ও তার সামনের শান্ত রূপমণ্ডিত গোরস্থান, যেখানে এই বাড়ির শ্রেষ্ঠ সন্তানরা একে একে শায়িত আছেন।',
    history: 'Dug during the era of Sheikh Dower Ali Miah to provide clean water to the village community.',
    historyBn: 'গ্রামের মানুষের সুপেয় পানির সুবিধার্থে শেখ ডাওর আলী মিয়ার আমলে এই দীঘি খনন করা হয়।',
    constructionYear: '1835',
    branch: 'Community Common Property',
    caretaker: 'Miah Bari Elders',
    caretakerBn: 'মিয়া বাড়ির সামাজিক পরিচালনা কমিটি',
    photos: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&auto=format&fit=crop&q=80'],
    documents: [],
    notes: 'A quiet sanctuary of peace and remembrance.'
  }
];

export const INITIAL_DOCUMENTS: DocumentItem[] = [
  {
    id: 'doc1',
    title: 'Garamara Miah Bari Lineage & Historical Memoir',
    titleBn: 'বাপ দাদার ঠিকানা, আমার গ্রামের বাড়ি (স্মৃতিকথা)',
    description: 'Authentic 7-generation genealogy record describing the arrival of Sheikh Ikhtiyar Uddin from Arabia and the family branches of Amirabad, Feni.',
    descriptionBn: 'ফেনী সোনাগাজী গড়ামারা গ্রামের ৭ পুরুষের রক্তধারার সঠিক ঐতিহাসিক বিবরণ ও বংশলতিকার সারসংক্ষেপ।',
    url: '#',
    category: 'historical_record',
    date: '2024-07-04',
    privacy: 'public'
  },
  {
    id: 'doc2',
    title: 'Miah Bari Ancestral Homestead Trust Deed',
    titleBn: 'মিয়া বাড়ির পৈতৃক জমি ও মসজিদ ওয়াকফ সনদ',
    description: 'Historical land records and preservation deeds of Miah Bari homestead and jamme mosque in Garamara.',
    descriptionBn: 'গড়ামারা জামে মসজিদ ও পারিবারিক সম্পত্তি সংরক্ষণ সংক্রান্ত মূল দলিলপত্র।',
    url: '#',
    category: 'property_doc',
    date: '1920-03-12',
    privacy: 'public'
  }
];
