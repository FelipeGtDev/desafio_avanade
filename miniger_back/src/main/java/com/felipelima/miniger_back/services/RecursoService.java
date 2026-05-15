package com.felipelima.miniger_back.services;

import com.felipelima.miniger_back.models.Recurso;
import com.felipelima.miniger_back.repository.RecursoRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RecursoService implements IRecursoService {

    private final RecursoRepository repository;

    public RecursoService(RecursoRepository repository) {
        this.repository = repository;
    }

    @Override
    public Recurso save(Recurso recurso) {
        try {
            // Falha do servidor simulada ao tentar salvar no banco de dados
            return repository.save(recurso);
        } catch (Exception e) {
            throw new RuntimeException("Erro interno no servidor ao tentar salvar o recurso.", e);
        }
    }

    @Override
    public List<Recurso> findAll() {
        return repository.findAll();
    }
}
