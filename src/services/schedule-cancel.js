import { apiConfig } from "./api-config";

export async function scheduleCancel({ id }) {
    try {
        const response = await fetch(`${apiConfig.baseURL}/schedules/${id}`, {
            method: "DELETE"
        })

        if (!response.ok) {
            throw new Error(`Erro ${response.status} ao cancelar o agendamento`)
        }

        alert("Agendamento cancelado com sucesso!")
    } catch (error) {
        alert("Não foi possível cancelar o agendamento.")
    }
}