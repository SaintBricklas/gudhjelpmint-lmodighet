const userDashboard = (req, res) => {
  return res.json({ message: 'Welcome to the user dashboard!' });
};

const adminDashboard = (req, res) => {
  return res.json({ message: 'Welcome to the admin dashboard!' });
};

module.exports = {
  userDashboard,
  adminDashboard,
};
