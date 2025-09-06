import React from "react";
import { Navigate } from "react-router-dom";

export default function Blog(){
    // if(!estConnecte) 
    //     return <Navigate to="/" />

    return (
        <div>
            <h2>Liste des articles</h2>
            <div className="container">
                <div className="article">
                    <h3>Article 1</h3>
                    <Link to="/blog/1">Lire l'article</Link>
                </div>
            </div>
        </div>
    )
}