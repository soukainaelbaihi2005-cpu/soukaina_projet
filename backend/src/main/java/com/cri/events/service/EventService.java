package com.cri.events.service;

import com.cri.events.model.Event;
import com.cri.events.repository.EventRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EventService {

    private final EventRepository eventRepository;

    public EventService(EventRepository eventRepository) {
        this.eventRepository = eventRepository;
    }

    public List<Event> getAllEvents() {
        return eventRepository.findAll();
    }

    public Optional<Event> getEventById(Long id) {
        return eventRepository.findById(id);
    }

    public Event createEvent(Event event) {
        return eventRepository.save(event);
    }

    public Event updateEvent(Long id, Event updatedEvent) {
        return eventRepository.findById(id).map(existing -> {
            existing.setTitre(updatedEvent.getTitre());
            existing.setDescription(updatedEvent.getDescription());
            existing.setDate(updatedEvent.getDate());
            existing.setLieu(updatedEvent.getLieu());
            existing.setImage(updatedEvent.getImage());
            existing.setOrganisateur(updatedEvent.getOrganisateur());
            return eventRepository.save(existing);
        }).orElseThrow(() -> new RuntimeException("Événement non trouvé avec l'id : " + id));
    }

    public void deleteEvent(Long id) {
        if (!eventRepository.existsById(id)) {
            throw new RuntimeException("Événement non trouvé avec l'id : " + id);
        }
        eventRepository.deleteById(id);
    }
}
