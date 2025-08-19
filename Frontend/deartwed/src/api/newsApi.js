import axios from 'axios';

const API_URL = "http://localhost:8080/api/news";

export const getAllNews = () => axios.get(API_URL);
export const getNewsById = (id) => axios.get(`${API_URL}/${id}`);
export const createNews = (news) => axios.post(API_URL, news);
export const deleteNews = (id) => axios.delete(`${API_URL}/${id}`);
