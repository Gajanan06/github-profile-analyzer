const fetchGitHubProfile = require("../services/githubService");
const db = require("../config/db");

const analyzeProfile = async (req, res) => {
  try {
    const { username } = req.params;

    const profile = await fetchGitHubProfile(username);

    const accountCreatedAt = new Date(profile.created_at)
      .toISOString()
      .slice(0, 19)
      .replace("T", " ");

    const sql = `
      INSERT INTO profiles 
      (
        username,
        name,
        bio,
        public_repos,
        followers,
        following,
        avatar_url,
        profile_url,
        account_created_at
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      profile.login,
      profile.name,
      profile.bio,
      profile.public_repos,
      profile.followers,
      profile.following,
      profile.avatar_url,
      profile.html_url,
      accountCreatedAt,
    ];

    db.query(sql, values, (err, result) => {
      if (err) {
        if (err.code === "ER_DUP_ENTRY") {
          return res.status(400).json({
            success: false,
            message: "Profile already analyzed",
          });
        }

        return res.status(500).json({
          success: false,
          message: err.message,
        });
      }

      res.status(201).json({
        success: true,
        message: "Profile analyzed and stored successfully",
        data: {
          username: profile.login,
          followers: profile.followers,
          publicRepos: profile.public_repos,
        },
      });
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  analyzeProfile,
};