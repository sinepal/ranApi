import OtherActivity from "../models/otherActivity.js";

const otherActivities = [
  {
    sn: 1,
    activity: "Production of Informative Material for Children",
    district: "Kathmandu",
    vdcs: "9 municipalities of Kathmandu",
    beneficiaries: "Children",
    duration: "2072 Ashoj to Poush",
    fund: "Rs 298,320/00",
    sourceOfFund: "DDC, Kathmandu",
  },
  {
    sn: 2,
    activity: "Training on Proposal Writing and Delivering Speech",
    district: "Kathmandu",
    vdcs: "Babarmahal",
    beneficiaries: "WCF, CAC, and CBO",
    duration: "2071 Magh to Chaitra",
    fund: "Rs 157,580/00",
    sourceOfFund: "DDC Kathmandu",
  },
  {
    sn: 3,
    activity: "Women Leadership Training",
    district: "Kathmandu",
    vdcs: "Tarkeshor Municipality Ward No. 19",
    beneficiaries: "Members of Citizen Awareness Center",
    duration: "2071 Magh to Chaitra",
    fund: "Rs 69,350/00",
    sourceOfFund: "Tarkeshor Municipality",
  },
  {
    sn: 4,
    activity: "Training on House and Land Tax",
    district: "Kathmandu",
    vdcs: "Chandragiri Municipalities",
    beneficiaries: "Staffs of municipality and its wards",
    duration: "2071 Shrawan to Kartik",
    fund: "Rs 173,118/26",
    sourceOfFund: "Chandragiri Municipality",
  },
  {
    sn: 5,
    activity: "Preparation of Video Documentary of Milk Production in Nepal",
    district: "Kathmandu, Kavre",
    vdcs: "Kathmandu, Kavre",
    beneficiaries: "Milk Consumers of Nepal",
    duration: "2071 Jestha to Ashad",
    fund: "Rs 198,000/00",
    sourceOfFund: "National Dairy Development Board Nepal",
  },
  {
    sn: 6,
    activity:
      "Program on Youth Awareness, Leadership Development and Counseling",
    district: "Bhaktapur",
    vdcs: "Katunje",
    beneficiaries: "Youths",
    duration: "2070 Falgun to Ashad",
    fund: "Rs 113,400/00",
    sourceOfFund: "DDC Bhaktapur",
  },
  {
    sn: 7,
    activity:
      "Program on Youth Awareness, Leadership Development and Counseling",
    district: "Kathmandu",
    vdcs: "Tokha Saraswoti",
    beneficiaries: "Youths",
    duration: "2070 Falgun to Ashad",
    fund: "Rs 113,400/00",
    sourceOfFund: "DDC Kathmandu",
  },
  {
    sn: 8,
    activity: "Video Documentary on Kumari System",
    district: "Kathmandu",
    vdcs: "Several places of Lalitpur, Bhaktapur and Kathmandu",
    beneficiaries:
      "Newari Community and people involved in cultural protection",
    duration: "2071 Ashad to 2071 Kartik",
    fund: "Rs 30,000/00",
    sourceOfFund: "Cultural, Tourism and Civil Aviation Ministry",
  },
  {
    sn: 9,
    activity: "Solid Waste Management Program",
    district: "Kathmandu",
    vdcs: "Tinthana VDC",
    beneficiaries: "Villagers especially marginalized community",
    duration: "2071 Ashad",
    fund: "Rs 127,210/00",
    sourceOfFund:
      "Office of the Village Development Committee, Tinthana",
  },
  {
    sn: 10,
    activity: "Training on Gender and Social Inclusion",
    district: "Kathmandu",
    vdcs: "Balambu VDC",
    beneficiaries: "Villagers especially marginalized community",
    duration: "2071 Ashad",
    fund: "Rs 92,400/00",
    sourceOfFund:
      "Office of the Village Development Committee, Balambu",
  },
  {
    sn: 11,
    activity: "Livelihood Support Program (Training of Hand Embroidery)",
    district: "Kathmandu",
    vdcs: "Kathmandu Metropolitan City 29, Lainchour",
    beneficiaries: "Marginalized, Dalit, Janajati, Women",
    duration: "2071 Jestha and Ashad",
    fund: "Rs 200,000/00",
    sourceOfFund: "DDC Kathmandu",
  },
  {
    sn: 12,
    activity: "Livelihood Support Program (Training of Hand Embroidery)",
    district: "Kathmandu",
    vdcs: "Ichangunarayan VDC",
    beneficiaries: "Marginalized, Dalit, Janajati, Women",
    duration: "2071 Jestha and Ashad",
    fund: "Rs 100,000/00",
    sourceOfFund:
      "Office of the Village Development Committee, Ichangunarayan",
  },
  {
    sn: 13,
    activity: "Promotion of Environment Friendly Local Governance Program",
    district: "Bhaktapur",
    vdcs: "Nagarkot VDC, Nagarkot Secondary School",
    beneficiaries:
      "Women and girls from marginalized and Janajati community",
    duration: "2070 Falgun to 2071 Ashad",
    fund: "Rs 126,666/00",
    sourceOfFund: "Youth Information Center, Bhaktapur",
  },
  {
    sn: 14,
    activity: "Campaign on Declaring Open Defecation Free Area",
    district: "Rasuwa",
    vdcs: "Thulogaun VDC",
    beneficiaries:
      "WCF, School, CAC, Political Leader, V-WASHCC, and Disadvantaged Community",
    duration: "2070 Falgun to 2071 Ashad",
    fund: "Rs 127,140/00",
    sourceOfFund:
      "Office of the District Development Committee Rasuwa",
  },
  {
    sn: 15,
    activity:
      "Awareness and Sensitization Raising Program Against HIV/AIDS",
    district: "Kathmandu",
    vdcs: "Manmaiju VDC",
    beneficiaries:
      "Women from marginalized and Janajati community",
    duration: "2070 Falgun to 2071 Ashad",
    fund: "Rs 1,270/00",
    sourceOfFund: "Youth Information Center, Kathmandu",
  },
  {
    sn: 16,
    activity: "Promotion of Environment Friendly Local Governance Program",
    district: "Mustang",
    vdcs: "Jomsom (Thini) VDC",
    beneficiaries:
      "Youth women from marginalized and Janajati community",
    duration: "2070 Falgun to 2071 Ashad",
    fund: "Rs 126,666/00",
    sourceOfFund:
      "Office of the District Development Committee, Mustang",
  },
  {
    sn: 17,
    activity: "Livelihood Support Program (Training of Hand Embroidery)",
    district: "Bhaktapur",
    vdcs: "Nakhel VDC",
    beneficiaries:
      "Marginalized, Dalit, Janajati, Women",
    duration: "2070 Magh 15 to Chaitra",
    fund: "Rs 118,000/00",
    sourceOfFund:
      "Office of the Village Development Committee, Nakhel",
  },
  {
    sn: 18,
    activity: "Off-Season Vegetable Production Training",
    district: "Lalitpur",
    vdcs: "Tikathali",
    beneficiaries: "Farmer Group",
    duration: "2070 Magh to Chaitra",
    fund: "Rs 64,125/00",
    sourceOfFund: "DDC, Lalitpur",
  },
  {
    sn: 19,
    activity:
      "Livelihood Support Program (Training on Unseasonal Vegetable Production)",
    district: "Lalitpur",
    vdcs: "Tikathali VDC",
    beneficiaries:
      "Marginalized, Dalit, Janajati, Women",
    duration: "2070 Magh 19 to Chaitra",
    fund: "Rs 64,125/00",
    sourceOfFund:
      "Office of the District Development Committee, Lalitpur",
  },
  {
    sn: 20,
    activity:
      "Production of Video Documentary of Water and Sanitation",
    district: "Kathmandu",
    vdcs: "3 VDCs of Kavre and 3 VDCs of Dhading",
    beneficiaries: "Villagers",
    duration: "2070 Mangshir 26 to Poush 28",
    fund: "Rs 297,755/00",
    sourceOfFund:
      "Rural Drinking Water and Sanitation Development Fund Committee",
  },
  {
    sn: 21,
    activity: "Good Governance Promotion Program",
    district: "Bhaktapur",
    vdcs: "Katunje, Dundu, Sipadol, Nengkhel",
    beneficiaries:
      "WCF, CAC, Child Club, Marginalized Community",
    duration: "2069 Shrawan to Bhadra",
    fund: "Rs 200,000/00",
    sourceOfFund: "VDCs",
  },
  {
    sn: 22,
    activity:
      "Program on Youth Awareness, Leadership Development and Counseling",
    district: "Kaski",
    vdcs: "Nirmalpokhari",
    beneficiaries: "Core Disadvantaged Youths",
    duration: "2069 Chaitra",
    fund: "Rs 113,400/00",
    sourceOfFund: "DDC, Kaski",
  },
  {
    sn: 23,
    activity: "Training on Proposal Writing and Delivering Speech",
    district: "Lalitpur",
    vdcs: "Satdobato",
    beneficiaries: "Social Mobilizers",
    duration: "2069 Ashad",
    fund: "Rs 51,580/00",
    sourceOfFund: "DDC Lalitpur",
  },
  {
    sn: 24,
    activity: "Training on Minute Writing, Anchoring and Speech",
    district: "Kaski",
    vdcs: "Dhikurpokhar",
    beneficiaries: "Youths, Men",
    duration: "2069 Jestha and Ashad",
    fund: "Rs 114,550/00",
    sourceOfFund: "DDC, Kaski",
  },
  {
    sn: 25,
    activity: "Promotion of Reproductive Health",
    district: "Kaski",
    vdcs: "Pokhara Municipality",
    beneficiaries: "Female (age of 15 to 49)",
    duration: "2069 Jestha",
    fund: "Rs 30,000/00",
    sourceOfFund: "DDC, Kaski",
  },
  {
    sn: 26,
    activity: "Health and Family Welfare Program",
    district: "Kaski",
    vdcs: "Pumdibhumidh",
    beneficiaries: "Youths",
    duration: "2068 Baisakh to Ashad",
    fund: "Rs 100,000/00",
    sourceOfFund: "DDC, Kaski",
  },
  {
    sn: 27,
    activity: "Health and Family Welfare Program",
    district: "Tanahun",
    vdcs: "Vyas Municipality Ward No. 6, 7, 8",
    beneficiaries:
      "Youth of Majhi, Bote, and Darai (Backward community - Bote, Majhi and Darai)",
    duration: "2068 Baisakh to Ashad",
    fund: "Rs 198,125/00",
    sourceOfFund: "Ministry of Youth and Sports",
  },
  {
    sn: 28,
    activity: "Health and Family Welfare Program",
    district: "Bhaktapur",
    vdcs:
      "School of Duwakot, Dadhikot, and Nagarkot",
    beneficiaries: "Youths / Students",
    duration: "2068 Baisakh to Ashad",
    fund: "Rs 102,000/00",
    sourceOfFund: "DDC Bhaktapur",
  },
  {
    sn: 29,
    activity:
      "Behavioral Change and Capacity Development Program",
    district: "Bhaktapur",
    vdcs: "Katunje, Dundu, Sipadol, Nengkhel",
    beneficiaries:
      "10 Groups in each VDCs, WCF, CAC, Teachers and Students",
    duration: "2067 Magsir to 2068 Ashar",
    fund: "Rs 250,000/000",
    sourceOfFund: "DDCs, VDCs",
  },
  {
    sn: 30,
    activity:
      "Training on Leadership Development to the Representative of Marginalized Community Organization",
    district: "Kathmandu",
    vdcs:
      "Jhormahakal, Kavresthali, Jitpurfedi, Dharmasthali and Sangla",
    beneficiaries:
      "Representative of marginalized community organization",
    duration: "2067 Ashad",
    fund: "Rs 125,000/00",
    sourceOfFund: "DDC Kathmandu",
  },
  {
    sn: 31,
    activity:
      "Livelihood Support Program (Training of Hand Embroidery)",
    district: "Kathmandu",
    vdcs: "Dhapasi VDC",
    beneficiaries:
      "Marginalized, Dalit, Janajati, Women",
    duration: "2069 Jestha 26 to 2069 Ashad 20",
    fund: "Rs 50,000/00",
    sourceOfFund:
      "Office of the Village Development Committee, Dhapasi",
  },
  {
    sn: 32,
    activity:
      "Livelihood Support Program (Training of Hand Embroidery)",
    district: "Kathmandu",
    vdcs: "Manmaiju VDC",
    beneficiaries:
      "Marginalized, Dalit, Janajati, Women",
    duration: "2069 Jestha 26 to 2069 Ashad 20",
    fund: "Rs 70,000/00",
    sourceOfFund:
      "Office of the Village Development Committee, Manmaiju",
  },
];

const seedOtherActivities = async (): Promise<void> => {
  await OtherActivity.deleteMany({});

  await OtherActivity.insertMany(otherActivities);

  console.log(
    `Seeded ${otherActivities.length} other activities`
  );
};

export default seedOtherActivities;