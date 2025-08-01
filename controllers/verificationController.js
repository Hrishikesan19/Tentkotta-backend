import User from '../models/User.js';

export const verifyEmail = async (req, res) => {
  const { username, verificationCode } = req.body;

  const user = await User.findOne({ username });
  if (!user) return res.status(404).send("usernotfound");
  if (user.emailVerified) return res.status(400).send("alreadyverified");
  if (user.verificationCode !== verificationCode) return res.status(400).send("invalidcode");
  if (new Date() > user.verificationCodeExpires) return res.status(400).send("codeexpired");

  user.emailVerified = true;
  user.verificationCode = undefined;
  user.verificationCodeExpires = undefined;
  await user.save();

  res.send("emailverified");
};
