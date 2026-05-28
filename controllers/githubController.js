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


const getAllProfiles = (req, res) => {
  const sql = "SELECT * FROM profiles";

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }

    res.status(200).json({
      success: true,
      count: results.length,
      data: results,
    });
  });
};

const getSingleProfile = (req, res) => {
  const { username } = req.params;

  const sql = "SELECT * FROM profiles WHERE username = ?";

  db.query(sql, [username], (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }

    // Profile not found
    if (results.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    res.status(200).json({
      success: true,
      data: results[0],
    });
  });
};

module.exports = {
  analyzeProfile,
  getAllProfiles,
  getSingleProfile,
};