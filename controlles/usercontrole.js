const User = require("../model/user");

exports.insert = async (req, res) => {
  try {
    const user = new User(req.body);
    user.save();
    return res.status(201).send({ msg: "success" });
  } catch (error) {
    return res.send(503).send({ msg: error.message });
  }
};

exports.finduser = async (req, res) => {
  try {
    const result = await User.find();
    return res.status(200).send(result);
  } catch (error) {
    return res.send(503).send({ msg: error.message });
  }
};

exports.findbyid = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await User.findById(id);
    return res.status(200).send(result);
  } catch (error) {
    return res.send(503).send({ msg: error.message });
  }
};
exports.updateuser = async (req, res) => {
  try {
    const { id } = req.query;
    const result = await User.findByIdAndUpdate(id, req.body, { new: true });
    return res.status(202).send(result);
  } catch (error) {
    return res.send(503).send({ msg: error.message });
  }
};

exports.deleteuser = async (req, res) => {
  try {
    const { id } = req.query;
    const result = await User.deleteOne({ _id: id });
    return res.status(202).send(result);
  } catch (error) {
    return res.send(503).send({ msg: error.message });
  }
};
