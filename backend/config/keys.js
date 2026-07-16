// module.exports = {
// 	mongoUri:
// 		'mongodb+srv://s85033063:Manjesh99@cluster0.kc8mk.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0',
// 	secretOrKey: 'secret',
// };


module.exports = {
  mongoUri: process.env.MONGO_URI,
  secretOrKey: process.env.SECRET_OR_KEY,
};