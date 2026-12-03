const express = require("express");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const {
  DynamoDBClient
} = require("@aws-sdk/client-dynamodb");

const {
  DynamoDBDocumentClient,
  PutCommand
} = require("@aws-sdk/lib-dynamodb");

const app = express();

/*
    AWS SDK uses:
    1. IAM Role attached to EC2
    2. Region configured on the instance/environment
*/

const ddbClient = new DynamoDBClient({});

const dynamoDB = DynamoDBDocumentClient.from(ddbClient);

const TABLE_NAME = "users";

app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "UP"
  });
});

app.post("/api/users", async (req, res) => {

  try {

    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        message: "Name and Email are required"
      });
    }

    const command = new PutCommand({
      TableName: TABLE_NAME,
      Item: {
        userId: uuidv4(),
        name,
        email,
        createdAt: new Date().toISOString()
      }
    });

    await dynamoDB.send(command);

    return res.status(201).json({
      success: true,
      message: "User created successfully"
    });

  } catch (error) {

    console.error("DynamoDB Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });
  }
});

/*
    Internal application port.
    Traffic flow:

    Internet
        ↓
      ALB
        ↓
     Nginx
        ↓
    NodeJS:3000
*/

app.listen(3000, () => {
  console.log("Application started on port 3000");
});