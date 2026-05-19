const AWS = require('aws-sdk')

const getTaskId = async (event) => {
    try {
        const dynamodb = new AWS.DynamoDB.DocumentClient();
        const { id } = event.pathParameters;

        const result = await dynamodb.get({
            TableName: "TaskTable",
            Key: { id },
        }).promise();

        if (!result.Item) {
            return {
                statusCode: 404,
                body: JSON.stringify({ message: "Tarea no encontrada" }),
            };
        }

        return {
            statusCode: 200,
            body: JSON.stringify(result.Item),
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

module.exports = { getTaskId }