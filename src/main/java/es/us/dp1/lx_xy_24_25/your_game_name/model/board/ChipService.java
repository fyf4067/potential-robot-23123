package es.us.dp1.lx_xy_24_25.your_game_name.model.board;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import es.us.dp1.lx_xy_24_25.your_game_name.model.utils.TileType;
import jakarta.validation.Valid;

@Service
public class ChipService {
    ChipRepository repo;
    @Autowired
    public ChipService(ChipRepository repo){
        this.repo = repo;
    }

    @Transactional(readOnly=true)
    List<Chip> getChips(){
        return repo.findAll();
    }

    @Transactional(readOnly=true)
    public Chip getById(int id){
        Optional<Chip> res = repo.findById(id);
        return res.isPresent()?res.get():null;
    }

    @Transactional
    public Chip newChip(){
        return repo.save(new Chip());
    }


    @Transactional
    public Chip saveChip(@Valid Chip newChip){
        return repo.save(newChip);
    }

    @Transactional
    public void deleteChipById(int id){
        repo.deleteById(id);
    }

    @Transactional
    public Chip setChipSalmons(@Valid Chip chip, Integer x){
        chip.setNumSalmons(x);
        return repo.save(chip);
    }
}
