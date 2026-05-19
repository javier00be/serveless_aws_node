const AWS = require('aws-sdk')

const deleteTask = async (event) => {
    try {
        const dynamodb = new AWS.DynamoDB.DocumentClient();
        const { id } = event.pathParameters;

        const result = await dynamodb.delete({
            TableName: "TaskTable",
            Key: { id },
        }).promise();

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

module.exports = { deleteTask }