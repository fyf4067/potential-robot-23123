package es.us.dp1.lx_xy_24_25.your_game_name.model.playerMatch;

import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;

import es.us.dp1.lx_xy_24_25.your_game_name.exceptions.ResourceNotFoundException;
import jakarta.validation.Valid;

@Service
public class PlayerMatchService {

    private final PlayerMatchRepository playerMatchRepository;

    @Autowired
    public PlayerMatchService(PlayerMatchRepository playerMatchRepository) {
        this.playerMatchRepository = playerMatchRepository;
    }

    @Transactional(readOnly = true)
    public List<PlayerMatch> findAll() {
        return playerMatchRepository.findAll();
    }

    @Transactional(readOnly = true)
    public List<PlayerMatch> findByMatchId(Integer matchId) {
        return playerMatchRepository.findByMatchId(matchId);
    }

    public Long countWinsByUsername(String name) {
        return playerMatchRepository.countWinsByUsername(name);
    }

    public Long countMatchesByUsername(String name) {
        return playerMatchRepository.countMatchesByUsername(name);
    }

    public Long sumScoreByUsername(String name) {
        Long sum = playerMatchRepository.sumScoreByUsername(name);
        return sum != null ? sum : 0L;
    }

    @Transactional(readOnly = true)
	public PlayerMatch findPlayerMatch(Integer id) {
		return playerMatchRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("User", "id", id));
	}

    @Transactional
	public void deletePlayerMatch(Integer id) {
		PlayerMatch toDelete = findPlayerMatch(id);
		this.playerMatchRepository.delete(toDelete);
	}

    @Transactional
    public PlayerMatch updatePlayerMatch(@Valid PlayerMatch playerMatch, Integer idToUpdate) {
    PlayerMatch toUpdate = findPlayerMatch(idToUpdate);
    toUpdate.setIsHisTurn(playerMatch.getIsHisTurn());
    toUpdate.setIsSpectator(playerMatch.getIsSpectator());
    toUpdate.setPosition(playerMatch.getPosition());
    toUpdate.setScore(playerMatch.getScore());
    return playerMatchRepository.save(toUpdate);
}
    @Transactional(readOnly = true)
    public Long countPlayersByMatch(Integer matchId) {
        return playerMatchRepository.countPlayersByMatch(matchId);
    }   

}
