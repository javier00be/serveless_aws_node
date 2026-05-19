const AWS = require('aws-sdk')

const updateTask = async (event) => {
    try {
        const dynamodb = new AWS.DynamoDB.DocumentClient();
        const { id } = event.pathParameters;
        const { title, description } = JSON.parse(event.body);

        const result = await dynamodb.update({
            TableName: "TaskTable",
            Key: { id },
            UpdateExpression: "set title = :title, description = :description",
            ExpressionAttributeValues: {
                ":title": title,
                ":description": description,
            },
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

module.exports = { updateTask }