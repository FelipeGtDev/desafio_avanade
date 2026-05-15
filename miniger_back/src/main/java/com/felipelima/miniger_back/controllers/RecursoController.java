package com.felipelima.miniger_back.controllers;

import com.felipelima.miniger_back.mapper.RecursoMapper;
import com.felipelima.miniger_back.models.Recurso;
import com.felipelima.miniger_back.models.records.RecursoInput;
import com.felipelima.miniger_back.services.IRecursoService;
import com.felipelima.miniger_back.services.RecursoService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class RecursoController {

    private final IRecursoService recursoService;
    private final RecursoMapper mapper;

    public RecursoController(IRecursoService recursoService, RecursoMapper mapper) {
        this.recursoService = recursoService;
        this.mapper = mapper;
    }

    @PostMapping("/recursos")
    public ResponseEntity<Recurso> addRecurso(@RequestBody RecursoInput recursoInput) {
        var recurso = mapper.toEntity(recursoInput);
        return ResponseEntity.ok(recursoService.save(recurso));
    }

    @GetMapping("/recursos")
    public ResponseEntity<List<Recurso>> list(){
        var recursos = recursoService.findAll();
        
        return ResponseEntity.status(200).body(recursos);
    }
}
