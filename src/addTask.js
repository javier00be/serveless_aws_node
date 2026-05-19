const { randomUUID } = require('crypto');
const AWS = require('aws-sdk')

const addTask = async (event) => {
    try {
        console.log("Recibiendo petición de tarea");
        
        const dynamodb = new AWS.DynamoDB.DocumentClient();

        if (!event.body) {
            return {
                statusCode: 400,
                body: JSON.stringify({ message: "Cuerpo vacío" })
            };
        }

        const { title, description } = JSON.parse(event.body);
        const createdAt = new Date().toISOString()
        const id = randomUUID();

        const task = {
            id,
            title,
            description,
            createdAt,
        };

        console.log("Guardando en DynamoDB:", id);

        await dynamodb.put({
            TableName: "TaskTable",
            Item: task,
        }).promise();

        return {
            statusCode: 200,
            body: JSON.stringify(task),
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
}; 

module.exports = { addTask }