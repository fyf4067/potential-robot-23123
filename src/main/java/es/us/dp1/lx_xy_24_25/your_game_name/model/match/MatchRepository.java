package es.us.dp1.lx_xy_24_25.your_game_name.model.match;

import java.util.List;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MatchRepository extends CrudRepository<Match, Integer>{

        List<Match> findAll();

        public Match findByName(String name);
}
