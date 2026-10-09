
const members = [
  {
    name: "Mr. Yubraj Devkota",
    position: "Chairperson",
    type: "board" as const,
    description:
      "Leading organizational strategy and working toward stronger communities, accountability, and inclusion.",
  },

  {
    name: "Mr. Dhananjaya Poudel",
    position: "Vice-Chairperson",
    type: "board" as const,
    description:
      "Coordinating programs and partnerships focused on community development and human rights.",
  },

  {
    name: "Ms. Ambika Kaudel",
    position: "Treasurer",
    type: "board" as const,
    description:
      "Managing financial planning, reporting, and organizational accountability.",
  },

  {
    name: "Mr. Binod Poudel",
    position: "Spoke Person",
    type: "board" as const,
    description:
      "Working directly with communities to implement inclusive and sustainable development programs.",
  },

  {
    name: "Er. Deepak Lochan Adhikari",
    position: "Senior Technical Consultant",
    type: "consultant" as const,
    experience: "Over 35 Years",
    expertise:
      "Natural Resources Management, Civil Engineering, Agriculture, Irrigation, Water Resources and Rural Infrastructure Development.",
    description:
      "Er. Deepak Lochan Adhikari is a senior development professional with more than 35 years of experience in natural resources management, civil engineering, agriculture, irrigation, and rural infrastructure development. He holds an M.Sc. in Natural Resources Management from Pokhara University and an M.Sc. in Civil Engineering from the Tajik Polytechnic Institute. He has led numerous agriculture, irrigation, and rural development projects and contributed to research and technical guidelines for piped water supply, rainwater harvesting, and micro-irrigation technologies.",
  },

  {
    name: "Dr. Dhurba Pant",
    position: "Senior Consultant",
    type: "consultant" as const,
    experience: "Over 35 Years",
    expertise:
      "Development Sociology, Rural Development, Socio-economic Research, Social Inclusion and Water Resources Management.",
    description:
      "Dr. Dhurba Pant is a senior development specialist with extensive experience in development sociology, rural development, socio-economic research, and natural resource management. He holds a Ph.D. in Development Sociology, an M.Sc. in Rural Sociology, and an M.A. in Economics. He has served as a senior consultant on national and international development projects, with expertise in social inclusion, stakeholder engagement, participatory planning, socio-economic research, water resources management, project management, and quality assurance.",
  },

  {
    name: "Er. Umanath Devkota",
    position: "Senior Consultant",
    type: "consultant" as const,
    experience: "Over 35 Years",
    expertise:
      "WASH, Environmental Management, Rural Water Supply, Community Development and Participatory Planning.",
    description:
      "Er. Umanath Devkota is a senior development and engineering professional with more than 35 years of experience in Water, Sanitation and Hygiene (WASH), environmental management, rural water supply, and community development. He holds an M.Sc. in Environmental Management and an M.Sc. in Civil Engineering. He has extensive experience in Water Use Master Plan surveys, WASH planning, community mobilization, participatory rural appraisal, monitoring and evaluation, and integrated water resource planning.",
  },

  {
    name: "Mr. Binod Paudel",
    position: "Team Leader",
    type: "consultant" as const,
    experience: "Over 25 Years",
    expertise:
      "Development Communication, Governance, Social Accountability, Research, Project Management and Media.",
    description:
      "Mr. Binod Paudel is a development communication and governance professional with more than 25 years of experience in project management, research, governance, media, and social accountability. He is currently the Executive Director of Right to Access Nepal. He has managed and implemented donor-funded projects in good governance, WASH, education, livelihoods, agriculture, community development, and social accountability.",
  },

  {
    name: "Ms. Tika Ale Magar",
    position: "Accountant",
    type: "consultant" as const,
    experience: "Over 10 Years of Professional Experience with RAN",
    qualification: "BBS",
    expertise:
      "Accounting, Financial Management, Budgeting, Donor-Funded Project Accounting, Financial Documentation, Reporting and Compliance.",
    description:
      "Ms. Tika Ale Magar is an experienced finance and accounting professional with a BBS and over 10 years of experience with RAN, along with three years of experience in the cooperative sector. She has managed accounting, financial documentation, budgeting, expenditure tracking, reporting, and compliance for more than 30 development programs, including projects supported by IWRM, USAID/WWF Hariyo Ban, NARDF, and Buddhist Tzu Chi Charity Foundation. Her expertise in donor-funded project accounting and financial management contributes to RAN's financial accountability and effective program implementation.",
  },
];

const seedMembers = async (): Promise<void> => {
  console.log(
    `Members seed skipped: ${members.length} members are managed through the admin panel.`
  );
};

export default seedMembers;
