
const users = require('../data/MOCK_DATA.json')
const users2 = require('../data/users.json');

exports.getUser = (req, res) => {
    res.json(users);
};

exports.getUser = (req, res) => {
    res.json(users2);
}

exports.getUserId = (req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);
    if(user){
        return res.json(user);
    }
    return res.status(404).json({message: "User is not found"});
};

exports.getUserId = (req, res) => {
    const id = parseInt(req.params.id);
    const user2 = users2.find(u => u.id === id);
    if(user2){
        return res.json(user2);
    }
    return res.status(404).json({message : "User not found"});
}

exports.createUser = (req, res) => {
    res.json(users2);
}
