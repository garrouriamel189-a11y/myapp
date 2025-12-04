"use client";
import React, { useState } from 'react';
// Fonction pour la calculatrice d'addition
function Calculator() {
    const [num1, setNum1] = useState(0);
    const [num2, setNum2] = useState(0);
    const [result, setResult] = useState(null);
    // Fonction pour effectuer l'addition
    function handleAddition() {
        setResult(parseFloat(num1) + parseFloat(num2));
    }
    // Gestionnaire d'événements pour les champs d'entrée
    const handleNum1Change = (e) => {
        setNum1(e.target.value)
    }

    const handleNum2Change = (e) => {
        setNum2(e.target.value) 
    }


    return (
        <div className="flex flex-col items-center p-10 bg-gray-100 h-screen">
            <h1 className="text-2xl font-bold mb-4">Calculatrice d'Addition</h1>
            {/* Champs d'entrée pour les deux nombres */}
            <input type="number" placeholder="Nombre 1" value={num1} onChange={handleNum1Change}
                className="mb-4 p-2 border border-gray-300 rounded-md" />
            <input type="number" placeholder="Nombre 2" value={num2} onChange={handleNum2Change}
                className="mb-4 p-2 border border-gray-300 rounded-md" />
            {/* Bouton pour effectuer l'addition */}
            <button onClick={handleAddition} className="bg-blue-500 text-white p-2 roundedmd">Calculer</button>
            {/* Affichage du résultat */}
            {result !== null && (
                <div className="bg-white text-black p-4 rounded-md border border-gray-300 mt-4">
                    <h2 className="text-lg font-bold">Résultat : {result}</h2>
                </div>
            )}
        </div>
    );
} export default Calculator; 