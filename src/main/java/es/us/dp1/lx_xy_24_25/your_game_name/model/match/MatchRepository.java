package es.us.dp1.lx_xy_24_25.your_game_name.model.match;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MatchRepository extends CrudRepository<Match, Integer>{

        List<Match> findAll();

        Optional<Match> findById(Integer id);

        public Match findByName(String name);
        @Query("SELECT m FROM Match m WHERE m.password IS NULL OR m.password = ''")
        public List<Match> findJoinableMatches();
}
