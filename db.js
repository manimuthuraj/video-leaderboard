import SequelizePkg from "sequelize";
const { Sequelize, QueryTypes } = SequelizePkg;

export const sequelize = new Sequelize("rocked", "root", undefined, {
  host: "localhost",
  dialect: "mysql",
  logging: false,
});


async function runQuery(sql, options = {}) {
  try {
    const data = await sequelize.query(sql, options);
    return data;
  } catch (err) {
    console.error("Query failed:", err.message);
    throw err;
  }
}

export { Sequelize, QueryTypes, };
