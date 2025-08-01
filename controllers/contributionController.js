import Contribution from '../models/Contribution.js';
import User from '../models/User.js';

export const contribute = async (req, res) => {
  try {
    const { contributionText } = req.body;

    // 🔐 Extract username from JWT token
    const username = req.user.username;

    const user = await User.findOne({ username });
    if (!user) return res.status(404).send("usernotfound");
    if (!user.emailVerified) return res.status(403).send("emailnotverified");

    // ✅ Create contribution using authenticated user's identity
    await Contribution.create({ username, contributionText, points: 2 });

    res.status(201).send("contributionadded");
  } catch (e) {
    console.error(e);
    res.status(500).send("internalerror");
  }
};

export const leaderboard = async (req, res) => {
  try {
    const result = await Contribution.aggregate([
      {
        $group: {
          _id: "$username",
          totalPoints: { $sum: "$points" }
        }
      },
      {
        $sort: { totalPoints: -1 }
      }
    ]);

    res.json(result);
  } catch (e) {
    console.error(e);
    res.status(500).send("internalerror");
  }
};
