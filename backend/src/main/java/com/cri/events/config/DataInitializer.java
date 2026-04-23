package com.cri.events.config;

import com.cri.events.model.Event;
import com.cri.events.repository.EventRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class DataInitializer implements CommandLineRunner {

    private final EventRepository repo;

    public DataInitializer(EventRepository repo) {
        this.repo = repo;
    }

    @Override
    public void run(String... args) {
        if (repo.count() > 0) return;

        repo.save(new Event(null,
            "Forum d'Investissement Régional 2024",
            "Rencontre annuelle des investisseurs et porteurs de projets dans la région de Laâyoune-Sakia El Hamra. Ateliers thématiques, networking et présentation des opportunités d'investissement.",
            LocalDateTime.of(2024, 6, 15, 9, 0),
            "Salle de conférence CRI Laâyoune",
            "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
            "CRI Laâyoune"));

        repo.save(new Event(null,
            "Journée Portes Ouvertes – Création d'Entreprise",
            "Accompagnement gratuit pour les porteurs de projets : conseils juridiques, fiscaux et administratifs pour créer votre entreprise en toute sérénité.",
            LocalDateTime.of(2024, 7, 3, 10, 0),
            "CRI Laâyoune – Hall principal",
            "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&q=80",
            "Direction CRI"));

        repo.save(new Event(null,
            "Atelier : Digitalisation des PME",
            "Formation pratique sur la transformation numérique des petites et moyennes entreprises : e-commerce, outils collaboratifs et présence en ligne.",
            LocalDateTime.of(2024, 7, 20, 14, 0),
            "Centre de Formation Professionnelle, Laâyoune",
            "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80",
            "CRI Laâyoune & ANAPEC"));

        repo.save(new Event(null,
            "Conférence : Opportunités d'Investissement dans les Énergies Renouvelables",
            "Focus sur le potentiel éolien et solaire de la région. Présentation des projets structurants et des mécanismes d'incitation à l'investissement vert.",
            LocalDateTime.of(2024, 9, 10, 9, 30),
            "Hôtel Parador, Laâyoune",
            "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800&q=80",
            "CRI Laâyoune & IRESEN"));
    }
}
