const AWS = require('aws-sdk')

const getTask = async (event) => {
    try {
        const dynamodb = new AWS.DynamoDB.DocumentClient();

        const result = await dynamodb.scan({
            TableName: "TaskTable",
        }).promise();

        if (!result.Items) {
            return {
                statusCode: 404,
                body: JSON.stringify({ message: "Tarea no encontrada" }),
            };
        }

        return {
            statusCode: 200,
            body: JSON.stringify(result.Items),
        };
    } catch (error) {
        console.error("Error capturado:", error);
        return {
            statusCode: 500,
            body: JSON.stringify({
                message: "Error interno en la función",
                error: error.message
            }),
        };
    }
    
}

module.exports = { getTask }