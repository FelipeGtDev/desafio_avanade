package com.felipelima.miniger_back.mapper;

import com.felipelima.miniger_back.models.Recurso;
import com.felipelima.miniger_back.models.records.RecursoInput;
import org.springframework.stereotype.Service;

@Service
public class RecursoMapper {

    public static Recurso toEntity(RecursoInput input) {
        if (input == null) {
            return null;
        }

        Recurso recurso = new Recurso();
        recurso.setNome(input.nome());
        recurso.setQuantidade(input.quantidade());
        recurso.setCategoria(input.categoria());
        
        return recurso;
    }
}
