'use client'
import { useState } from 'react';
export default function ClientList() {
    // Déclaration de l'état initial des clients
    const [clients, setClients] = useState([
        { nom: 'HZAMI', prenom: 'Mohamed', ville: 'MARSA' },
        { nom: 'AYEDI', prenom: 'Sami', ville: 'Tunis' },
        { nom: 'BENAMOR', prenom: 'Olfa', ville: 'Benarous' }
    ]);
    return (
        <div className="p-4">
            <h1 className="text-xl font-bold">Liste des clients</h1>
            <ul className="list-disc pl-5">
                {clients
                    .filter(client => client.ville !== 'Tunis') // Filtre les clients situés à Tunis
                    .map((client, index) => (
                        <li key={index} className="mb-2">
                            {client.prenom} {client.nom}, {client.ville}
                        </li>
                    ))}
            </ul>
        </div>
    );
}