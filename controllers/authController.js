import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import cryptoRandomString from 'crypto-random-string';
import { transporter } from '../utils/mailer.js';

export const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).send("notauthenticated");
    }

    if (!user.emailVerified) {
      return res.status(403).send("emailnotverified");
    }

    const token = jwt.sign(
      { id: user._id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
    );

    res.json({ message: "authenticated", token });
  } catch (err) {
    console.error(err);
    res.status(500).send("internalerror");
  }
};

export const register = async (req, res) => {
  try {
    const { name, department, username, password, year, email, interestedDomains } = req.body;

    if (await User.findOne({ username })) return res.status(409).send("usernameexists");
    if (await User.findOne({ email })) return res.status(409).send("emailexists");

    const code = cryptoRandomString({ length: 6, type: 'numeric' });
    const expires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    const user = new User({
      name,
      department,
      username,
      password,
      year,
      email,
      interestedDomains,
      verificationCode: code,
      verificationCodeExpires: expires
    });

    await user.save();

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Tentkotta Email Verification',
      text: `Hi ${name},\n\nYour verification code is: ${code}\nValid for 10 minutes.\n\n-Tentkotta`
    });

    res.status(201).send("registered");
  } catch (err) {
    console.error(err);
    res.status(500).send("internalerror");
  }
};
