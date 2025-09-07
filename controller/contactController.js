const getAllContacts = (req, res) => {
    res.status(200).json({message : "get all contacts"})
}

module.exports = {
    getAllContacts
}