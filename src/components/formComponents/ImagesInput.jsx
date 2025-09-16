import React, { useEffect, useState } from "react";

export default function ImagesInput({ image, setImage }) {
  const url = "https://la-taverne.ducompagnon.fr/api/images";
  const [images, setImages] = useState([]); // Changé le nom du setter

  useEffect(() => {
    fetchImages(); // Renommé pour éviter la confusion
  }, []);

  async function fetchImages() {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error, status: ${response.status}`);
      }
      const data = await response.json();
      // console.log(data);
      setImages(data); // Stocker les données dans l'état
    } catch (error) {
      console.error("Error fetching images:", error); // Corrigé le message d'erreur
    }
  }

  return (
    <div>
      <label htmlFor="image" className="block mb-2">
        Avatar
      </label>
      <select
        name="image"
        id="image"
        value={image}
        onChange={(e) => setImage(e.target.value)}
        required
        className="w-full p-2 mb-4 border border-gray-300 rounded"
      >
        <option value="">🔽Choisissez un Avatar🔽</option>
        {images.map(
          (
            img,
            index // Utilisé 'images' au lieu de 'classes'
          ) => (
            <option key={index} value={img.url}>
              {img.name}
            </option>
          )
        )}
      </select>
    </div>
  );
}
