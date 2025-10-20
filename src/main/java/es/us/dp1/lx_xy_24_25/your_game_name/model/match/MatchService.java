package es.us.dp1.lx_xy_24_25.your_game_name.model.match;

import java.time.LocalDateTime;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import org.springframework.transaction.annotation.Transactional;

import es.us.dp1.lx_xy_24_25.your_game_name.exceptions.ResourceNotFoundException;
import jakarta.validation.Valid;

@Service
public class MatchService {
    private MatchRepository repo;

    @Autowired
    public MatchService(MatchRepository repo){
        this.repo=repo;
    }

    @Transactional(readOnly = true)
    List<Match> getMatch(){
        return repo.findAll();
    }

    @Transactional(readOnly = true)
    List<Match> getMatchJoinable(){  
        return repo.findJoinableMatches();
    }

    @Transactional
    public Match newMatch(@Valid Match newMatch) {
        newMatch.setId(null);
        newMatch.setStatus("CREATED");
        newMatch.setCreatedAt(LocalDateTime.now());
        return repo.save(newMatch);
    }

     @Transactional(readOnly = true)
	public Match findMatch(Integer id) {
		return repo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Match", "id", id));
	}

    @Transactional
        public Match updateStatus(@Valid Match Match, Integer idToUpdate) {
        Match toUpdate = findMatch(idToUpdate);
        toUpdate.setStatus(Match.getStatus());
        return repo.save(toUpdate);
    }
    @Transactional
        public Match updateFinishDate(Integer idToUpdate) {
        Match toUpdate = findMatch(idToUpdate);
        toUpdate.setFinishedAt(LocalDateTime.now());
        return repo.save(toUpdate);
    }
    @Transactional
        public Match updateStartDate(Integer idToUpdate) {
        Match toUpdate = findMatch(idToUpdate);
        toUpdate.setStartedAt(LocalDateTime.now());
        return repo.save(toUpdate);
    }
    @Transactional
        public void deleteMatch(Integer id) {
        repo.deleteById(id);
    }
}
