package es.us.dp1.lx_xy_24_25.your_game_name.model.match;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import org.springframework.transaction.annotation.Transactional;

@Service
public class MatchService {
    MatchRepository repo;

    @Autowired
    public MatchService(MatchRepository repo){
        this.repo=repo;
    }

    @Transactional(readOnly = true)
    List<Match> getMatch(){
        return repo.findAll();
    }
}
