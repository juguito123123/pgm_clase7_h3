import React, { useEffect, useState } from "react";
import { DogImage, fetchDogImages } from "../service/sketchfabService";

//Use state se almacena la lista de imagenes de perros
//Use effect llama a la funcion fetchDogImages al montar el componente para obtener 12 imagenes de perros
//Cada imagen se muestra en una tarjeta con estilos CSS
//fetchDogImages obtiene multiples imagenes de perros desde la API de Dog CEO
const ModeloLista: React.FC = () => {
    const [dogImages, setDogImages] = useState<DogImage[]>([]);

    useEffect(() => {
        const getDogImages = async () => {
            const data = await fetchDogImages(12);
            setDogImages(data);
        };
        getDogImages();
    }, []);

    return (
        <div style={styles.container}>
            {dogImages.map((dog) => (
                <div key={dog.id} style={styles.card}>
                    <img src={dog.imageUrl} alt="Dog" style={styles.thumbnail} />
                </div>
            ))}
        </div>
    );
};

const styles = {
  container: {
    display: "flex",
    flexWrap: "wrap" as const,
    justifyContent: "center",
    gap: "24px",
    padding: "32px",
    background: "#f5f6fa",
  },
  card: {
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
    padding: "20px",
    width: "220px",
    textAlign: "center" as const,
    transition: "transform 0.2s",
  },
  thumbnail: {
    width: "100%",
    height: "140px",
    objectFit: "cover" as const,
    borderRadius: "8px",
    marginBottom: "12px",
  },
};

export default ModeloLista;