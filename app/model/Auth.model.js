const mongoose = require("mongoose");
const schema = mongoose.Schema;

const Authschema = new schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    image: {
      type: String,
    },
    public_Id: {
      type: String,
    },
    password: {
      type: String,
      required: true,
    },
    is_verifyed: {
       type:Boolean,
       default:false
    },
     verificationToken: String,
  },
  {
    timestamps: true,
  },
);
const Usersscheam = mongoose.model("user",Authschema)
module.exports = Usersscheam