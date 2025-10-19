package es.us.dp1.lx_xy_24_25.your_game_name.model.playerMatch;

import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;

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
        return playerMatchRepository.sumScoreByUsername(name);
    }
}
