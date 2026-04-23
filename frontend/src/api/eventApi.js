import axios from 'axios'

const BASE = 'http://localhost:8080/api/events'

export const getAllEvents    = ()          => axios.get(BASE).then(r => r.data)
export const getEventById   = (id)        => axios.get(`${BASE}/${id}`).then(r => r.data)
export const createEvent    = (data)      => axios.post(BASE, data).then(r => r.data)
export const updateEvent    = (id, data)  => axios.put(`${BASE}/${id}`, data).then(r => r.data)
export const deleteEvent    = (id)        => axios.delete(`${BASE}/${id}`)
