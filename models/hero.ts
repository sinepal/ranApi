import mongoose, { Document, Schema } from "mongoose";

export interface IHero extends Document {
image: {
url: string;
publicId: string;
};
text: string;
}

const heroSchema = new Schema<IHero>(
{
image: {
url: {
type: String,
required: true,
trim: true,
},


  publicId: {
    type: String,
    required: true,
    trim: true,
  },
},

text: {
  type: String,
  required: true,
  trim: true,
},


},
{
timestamps: true,
}
);

const Hero = mongoose.model<IHero>("Hero", heroSchema);

export default Hero;
