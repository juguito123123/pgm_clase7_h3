import axios from 'axios';

export interface DogImage {
    id: string;
    imageUrl: string;
}

const API_URL = 'https://dog.ceo/api/breeds/image/random';

//Dogimagine presenta cada imagen de perro con un id unico y la URL de la imagen
//fetchDogImages obtiene multiples imagenes de perros desde la API de Dog CEO
//La api devuelve un objeto con un mensaje que contiene la URL de la imagen y un estado de exito
export const fetchDogImages = async (count: number): Promise<DogImage[]> => {
    try {
        const requests = Array.from({ length: count }, () => axios.get(API_URL));
        const responses = await Promise.all(requests);
        return responses.map((response, index) => ({
            id: `dog-${index}`,
            imageUrl: response.data.message, //message contiene la URL de la imagen
        }));
    } catch (error) {
        console.error('Error en la API de Dog CEO:', error);
        return [];
    }
};