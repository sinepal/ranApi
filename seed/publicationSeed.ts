
import Publication from "../models/publication.js";

const publications = [
  // =========================================================
  // BOOK PUBLICATIONS
  // =========================================================

  {
    type: "book" as const,
    title: "Small Agriculture Farming",
    slug: "small-agriculture-farming",

    projectName:
      "Enhancing Sustainable Livelihood/Livestock for Indigenous Community in Tanahun District",

    fundedBy: "Hariyo Ban Program / WWF / USAID",

    bookRelated: "Vegetable and Poultry Farming",

    projectImplemented: "Tanahun District",

    description:
      "This publication documents practical knowledge, experiences, and livelihood opportunities associated with small-scale agriculture farming, with particular emphasis on vegetable and poultry production. It is based on experiences from the project 'Enhancing Sustainable Livelihood/Livestock for Indigenous Community in Tanahun District,' implemented to support indigenous communities through sustainable livelihood opportunities. The publication presents agriculture as an important means of strengthening household-level income and improving the productive use of local resources. It provides practical insights into vegetable and poultry farming and reflects experiences gained through community-level implementation. By documenting these experiences, the publication serves as a useful reference for communities, development practitioners, local stakeholders, and others interested in small-scale agricultural livelihood development.",

    focus:
      "Small-scale agriculture, vegetable farming, poultry farming, and sustainable livelihoods",

    projectBackground:
      "The publication is associated with a livelihood-focused project implemented among indigenous communities in Tanahun District. The project sought to promote sustainable livelihood opportunities through agriculture and livestock-related activities, including vegetable and poultry farming. The documented experiences provide an understanding of how locally appropriate agricultural activities can contribute to household livelihood improvement.",

    publicationContent:
      "The publication focuses primarily on vegetable and poultry farming and the opportunities these activities can provide for small-scale farmers and community households. It brings together practical experiences from the field and highlights agriculture-based livelihood options that can be adapted to local community conditions. The publication also reflects the importance of documenting field-based learning so that successful experiences and practical knowledge can be shared with wider communities and development practitioners.",

    significance:
      "Small-scale agriculture can provide communities with opportunities to strengthen household production, diversify livelihoods, and generate income from locally available resources. By documenting experiences in vegetable and poultry farming, this publication contributes to knowledge sharing around community-based livelihood development and sustainable agricultural practices.",

    coverImage: null,
  },

  {
    type: "book" as const,
    title: "Tourism Business (Homestay)",
    slug: "tourism-business-homestay",

    projectName:
      "Enhancing Sustainable Livelihood/Livestock for Indigenous Community in Tanahun District",

    fundedBy: "Hariyo Ban Program / WWF / USAID",

    bookRelated: "Tourism Business and Homestay",

    projectImplemented: "Tanahun District",

    description:
      "This publication highlights tourism-based livelihood opportunities with a particular focus on community-based homestay businesses. It documents experiences from the project 'Enhancing Sustainable Livelihood/Livestock for Indigenous Community in Tanahun District' and explores the potential of tourism to create sustainable income opportunities for indigenous communities. The publication presents homestay tourism as an approach that can connect local communities with visitors while creating opportunities to promote local culture, hospitality, products, and community-based enterprises. Through the documentation of field experiences, it provides practical perspectives on tourism-related livelihood development and the role of local communities in building sustainable tourism businesses.",

    focus:
      "Community-based tourism, homestay development, local enterprise, and sustainable livelihoods",

    projectBackground:
      "The publication emerged from a livelihood-focused project implemented in Tanahun District among indigenous communities. Alongside agriculture and livestock-related opportunities, the project explored tourism-based livelihoods, particularly homestay businesses. Community-based tourism can provide local households with opportunities to participate directly in tourism while retaining and promoting local knowledge, culture, and resources.",

    publicationContent:
      "The publication focuses on tourism business development and homestay enterprises. It reflects field experiences related to establishing and strengthening community-based tourism opportunities and discusses how homestays can become a source of livelihood for local households. The publication also highlights the connection between tourism, local communities, and the sustainable use of local resources and cultural assets.",

    significance:
      "Homestay tourism can create opportunities for local communities to diversify their livelihoods while promoting local culture, hospitality, and community-based enterprises. This publication contributes to knowledge and experience sharing on community-based tourism and provides useful insights for communities and development practitioners interested in sustainable tourism and livelihood development.",

    coverImage: null,
  },

  {
    type: "book" as const,
    title: "Goat Farming",
    slug: "goat-farming",

    projectName:
      "Engaging Youths in the Promotion of Underutilized Indigenous Crops and Goat Raising in Lalitpur District, Nepal",

    fundedBy:
      "National Agricultural Research and Development Fund (NARDF), Kathmandu",

    bookRelated: "Goat Farming",

    projectImplemented: "Lalitpur District",

    description:
      "This publication focuses on goat farming as an important livelihood opportunity and documents experiences from the project 'Engaging Youths in the Promotion of Underutilized Indigenous Crops and Goat Raising in Lalitpur District, Nepal.' The publication brings together practical experiences related to goat raising and explores its potential as an agriculture-based livelihood activity for communities and young people. It reflects the project's broader focus on engaging youth in agricultural activities while promoting underutilized indigenous crops and livestock-based opportunities. By documenting these experiences, the publication provides practical knowledge that can support communities, farmers, youth, development practitioners, and stakeholders interested in sustainable livestock and agricultural livelihood development.",

    focus:
      "Goat farming, youth engagement, livestock-based livelihoods, and indigenous agricultural resources",

    projectBackground:
      "The publication is associated with a project implemented in Lalitpur District with support from the National Agricultural Research and Development Fund (NARDF), Kathmandu. The project combined two important areas of agricultural development: the promotion of underutilized indigenous crops and goat raising. Youth engagement was an important component, recognizing the potential of agriculture and livestock activities to create productive livelihood opportunities for young people.",

    publicationContent:
      "The publication focuses on goat farming and the experiences associated with raising goats as a livelihood activity. It documents practical knowledge and field experiences while connecting goat production with broader agricultural livelihood opportunities. The publication also provides a record of experiences from a project that sought to encourage youth participation in agriculture and livestock production and promote locally relevant agricultural resources.",

    significance:
      "Goat farming can provide households and young people with an accessible livestock-based livelihood opportunity and can complement other agricultural activities. By documenting experiences from the Lalitpur project, this publication contributes to practical knowledge sharing on goat raising, youth participation in agriculture, and the development of sustainable rural livelihoods.",

    coverImage: null,
  },

  // =========================================================
  // OTHER BOOK PUBLICATIONS
  // =========================================================

  {
    type: "other-book" as const,
    title: "Collection of Success Stories of RAN",
    slug: "collection-of-success-stories",

    projectName: "Right to Access Nepal",

    fundedBy: "Right to Access Nepal",

    bookRelated: "Collection of Success Stories",

    projectImplemented: "Various Project Areas",

    description:
      "A collection of success stories highlighting the experiences, achievements and changes resulting from programs implemented by Right to Access Nepal.",

    coverImage: null,
  },

  {
    type: "other-book" as const,
    title: "Annual Progress Reports",
    slug: "annual-progress-reports",

    projectName: "Right to Access Nepal",

    fundedBy: "Right to Access Nepal",

    bookRelated: "Annual Progress Reports",

    projectImplemented: "Various Project Areas",

    description:
      "Annual progress reports documenting the activities, achievements, challenges and progress of Right to Access Nepal's programs and projects.",

    coverImage: null,
  },

  // =========================================================
  // VIDEO PUBLICATIONS
  // =========================================================

  {
    type: "video" as const,
    title: "Goat Raising Program in Nepal",
    slug: "goat-raising-program-in-nepal",

    description:
      "A documentary highlighting goat raising activities and field experiences from Nepal.",

    youtubeUrl: "https://www.youtube.com/watch?v=ri0-9Q7RnzY",
    videoId: "ri0-9Q7RnzY",

    available: true,
  },

  {
    type: "video" as const,
    title: "Homestay Program in Gorkha",
    slug: "homestay-program-in-gorkha",

    description:
      "A documentary showcasing the homestay program and community-based tourism experiences in Gorkha.",

    youtubeUrl: "https://youtu.be/5AsAZB32zxY",
    videoId: "5AsAZB32zxY",

    available: true,
  },

  {
    type: "video" as const,
    title: "Pilot Micro Irrigation Project in Nepal",
    slug: "pilot-micro-irrigation-project-in-nepal",

    description:
      "A documentary presenting the pilot micro irrigation project and its contribution to agricultural livelihoods.",

    youtubeUrl: "https://youtu.be/z2GT1DTLSuc",
    videoId: "z2GT1DTLSuc",

    available: true,
  },

  {
    type: "video" as const,
    title: "Milk Production in Nepal",
    slug: "milk-production-in-nepal",

    description:
      "A documentary exploring milk production and related agricultural activities in Nepal.",

    youtubeUrl: "https://www.youtube.com/watch?v=7oYt1mzVSRg",
    videoId: "7oYt1mzVSRg",

    available: true,
  },

  {
    type: "video" as const,
    title: "Water Supply Program in Nepal",
    slug: "water-supply-program-in-nepal",

    description:
      "A documentary highlighting water supply and community-based water and sanitation activities in Nepal.",

    youtubeUrl: "https://www.youtube.com/watch?v=nlOoHO8emvc",
    videoId: "nlOoHO8emvc",

    available: true,
  },

  {
    type: "video" as const,
    title: "Homestay Program in Tanahun",
    slug: "homestay-program-in-tanahun",

    description:
      "A documentary showcasing the homestay program and tourism-related livelihood activities in Tanahun.",

    youtubeUrl: "https://www.youtube.com/watch?v=5AsAZB32zxY",
    videoId: "5AsAZB32zxY",

    available: true,
  },

  {
    type: "video" as const,
    title: "Accountability (Public Hearing) Program in Nepal",
    slug: "accountability-public-hearing-program-in-nepal",

    description:
      "A documentary covering public hearing and accountability activities implemented in Nepal.",

    available: false,
  },

  {
    type: "video" as const,
    title: "Chinese media coverage",
    slug: "chinese-media-coverage",

    description:
      "A documentary highlights by chinese media right to access from Nepal.",

    youtubeUrl: "https://www.youtube.com/watch?v=jCiqlSk2DV8",
    videoId: "jCiqlSk2DV8",

    available: true,
  },
];

const seedPublications = async (): Promise<void> => {
  try {
    for (const publication of publications) {
      await Publication.findOneAndUpdate(
        {
          slug: publication.slug,
        },
        publication,
        {
          upsert: true,
          returnDocument: "after",
          setDefaultsOnInsert: true,
        }
      );
    }

    console.log(
      `Publications seeded successfully: ${publications.length}`
    );
  } catch (error) {
    console.error("Publication seed error:", error);
    throw error;
  }
};

export default seedPublications;
