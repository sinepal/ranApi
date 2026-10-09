
import Appreciation from "../models/appreciation.js";

const appreciations = [
  {
    sn: 1,
    name: "Rural Water Supply and Sanitation Fund Development Board (Fund Board)",
    year: "2013 AD",
    recognition: "Appreciation Letter",
    awardedFor:
      "Production Video Documentary to progress about water supply and sanitation programs",
    file: null,
  },
  {
    sn: 2,
    name: "Manamaiju VDC, Kathmandu",
    year: "2013 AD",
    recognition: "Appreciation Letter",
    awardedFor:
      "Successfully conduct the awareness programs to youth and women about the HIV/AIDS and Drug users.",
    file: null,
  },
  {
    sn: 3,
    name: "Tikathali VDC, Lalitpur",
    year: "2013 AD",
    recognition: "Appreciation Letter",
    awardedFor:
      "Successfully conduct the training to women and youth about the offseason and organic vegetable farming",
    file: null,
  },
  {
    sn: 4,
    name: "Jomsom VDC, Mustang",
    year: "2014 AD",
    recognition: "Appreciation Letter",
    awardedFor:
      "Successfully conduct the CFLG in community level",
    file: null,
  },
  {
    sn: 5,
    name: "Rural Water Supply and Sanitation Fund Development Board (Fund Board)",
    year: "2014 AD",
    recognition: "Appreciation Letter",
    awardedFor:
      "Successfully conduct the ODF / Sanitation program in Thulagaun Rasuwa",
    file: null,
  },
  {
    sn: 6,
    name: "Tinthana VDC, Kathmandu",
    year: "2014 AD",
    recognition: "Appreciation Letter",
    awardedFor:
      "Successfully conduct the sanitation/waste management and EFLG",
    file: null,
  },
  {
    sn: 7,
    name: "Balambu VDC, Ktm",
    year: "2014 AD",
    recognition: "Appreciation Letter",
    awardedFor:
      "Successfully conduct the GESI program",
    file: null,
  },
  {
    sn: 8,
    name: "Ichangunarayan VDC, Ktm",
    year: "2014 AD",
    recognition: "Appreciation Letter",
    awardedFor:
      "Successfully conduct the embroidery training to youth women",
    file: null,
  },
  {
    sn: 9,
    name: "DDC Kathmandu",
    year: "2014 AD",
    recognition: "Appreciation Letter",
    awardedFor:
      "Successfully conduct the embroidery training to youth women",
    file: null,
  },
  {
    sn: 10,
    name: "DDC Kathmandu",
    year: "2014 AD",
    recognition: "Appreciation Letter",
    awardedFor:
      "Successfully conduct the proposal and report writing training to youth women",
    file: null,
  },
  {
    sn: 11,
    name: "Chandragiri Municipality",
    year: "2015 AD",
    recognition: "Appreciation Letter",
    awardedFor:
      "Successfully conduct the Tax collection training to municipal staffs",
    file: null,
  },
  {
    sn: 12,
    name: "Election Commission, Kathmandu",
    year: "2016 AD",
    recognition: "Appreciation Letter",
    awardedFor:
      "Successfully complete to prepare the “Electoral Statistical Book”",
    file: null,
  },
  {
    sn: 13,
    name: "Rural Water Supply and Sanitation Fund Development Board (Fund Board)",
    year: "2017 AD",
    recognition: "Appreciation Letter",
    awardedFor:
      "Support to decelared the ODF in Rasuwa District",
    file: null,
  },
  {
    sn: 14,
    name: "Rural Water Supply and Sanitation Fund Development Board (Fund Board)",
    year: "2017 AD",
    recognition: "Appreciation Letter",
    awardedFor:
      "Effectively conduct the water supply/WASH and sanitation program in Kavrekhola VDC, Rasuwa District",
    file: null,
  },
  {
    sn: 15,
    name: "Gurash VDC, Dailekh",
    year: "2017 AD",
    recognition: "Appreciation Letter",
    awardedFor:
      "Successfully installed the irrigation pond and small irrigation equipment to farmers",
    file: null,
  },
  {
    sn: 16,
    name: "Tanahun Municipality, Damauli",
    year: "2018 AD",
    recognition: "Appreciation Letter",
    awardedFor:
      "Successfully conduct the Community Home Stay project in Kulung VDC, Tanahun by the support to WWF/USAID/Hariyo Ban Program",
    file: null,
  },
  {
    sn: 17,
    name: "Shree Dharmasthali Basic School, Pokhara",
    year: "2019 AD",
    recognition: "Appreciation Letter",
    awardedFor:
      "Successfully distribute the school materials for 75 students and support to computer fees for 10 students",
    file: null,
  },
];

const seedAppreciations = async (): Promise<void> => {
  for (const appreciation of appreciations) {
    await Appreciation.findOneAndUpdate(
      { sn: appreciation.sn },
      appreciation,
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
      }
    );
  }

  console.log(
    `Appreciations seeded successfully: ${appreciations.length} records`
  );
};

export default seedAppreciations;
