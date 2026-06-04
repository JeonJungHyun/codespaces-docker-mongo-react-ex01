require("dotenv").config();
const { MongoClient } = require("mongodb");

const uri = process.env.MONGO_URI;

const client = new MongoClient(uri);

const dbName = "wish";
const collectionName = "wish";

async function getWishList() {
  try {
    await client.connect();
    console.log("MongoDB Atlas 접속 성공");

    const db = client.db(dbName);
    const collection = db.collection(collectionName);

    const nctList = await collection.find().toArray();

    console.log("nct 목록:");
    console.log(nctList);
  } catch (err) {
    console.error("nct 목록 조회 실패:", err.message);
  } finally {
    await client.close();
  }
}

getWishList();