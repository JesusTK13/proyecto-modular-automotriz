require('dotenv').config();
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite',
  logging: false,
});

const connectMongo = async () => {
  console.log('MongoDB omitido para demo');
};

module.exports = { sequelize, connectMongo };
