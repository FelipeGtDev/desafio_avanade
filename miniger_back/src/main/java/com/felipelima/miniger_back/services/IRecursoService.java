package com.felipelima.miniger_back.services;

import com.felipelima.miniger_back.models.Recurso;

import java.util.List;

public interface IRecursoService {

    Recurso save(Recurso recurso);

    List<Recurso> findAll();
}
