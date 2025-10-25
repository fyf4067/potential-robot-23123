package es.us.dp1.lx_xy_24_25.your_game_name.model.playerMatch;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.DeleteMapping;

import es.us.dp1.lx_xy_24_25.your_game_name.exceptions.ResourceNotFoundException;
import es.us.dp1.lx_xy_24_25.your_game_name.model.match.Match;
import es.us.dp1.lx_xy_24_25.your_game_name.model.match.MatchRepository;
import es.us.dp1.lx_xy_24_25.your_game_name.user.User;
import es.us.dp1.lx_xy_24_25.your_game_name.user.UserRepository;
import jakarta.persistence.EntityNotFoundException;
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

    @Autowired
    private UserRepository playerRepository;

    @Autowired
    private MatchRepository matchRepository;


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
    public Integer countPlayersByMatch(Integer matchId) {
        return playerMatchRepository.findNonSpectatorUsernamesByMatchId(matchId).size();
    }   

    @Transactional
     public PlayerMatch newPlayerMatch(PlayerMatch playerMatch) {
        User player = playerRepository.findById(playerMatch.getPlayer().getId())
            .orElseThrow(() -> new EntityNotFoundException("Player not found"));
        Match match = matchRepository.findById(playerMatch.getMatch().getId())
            .orElseThrow(() -> new EntityNotFoundException("Match not found"));

        if (playerMatchRepository.existsByPlayerInActiveMatch(player.getId())) {
        throw new IllegalStateException("You are already in an active match.");
        }
        playerMatch.setPlayer(player);
        playerMatch.setMatch(match);
        playerMatch.setIsHisTurn(false);
        playerMatch.setIsSpectator(false);
        playerMatch.setScore(0);
        playerMatch.setPosition(null);
        return playerMatchRepository.save(playerMatch);
    }

    @Transactional
    public PlayerMatch findByMatchIdAndPlayerId(Integer matchId, Integer playerId) {
        return playerMatchRepository.findByMatchIdAndPlayerId(matchId, playerId)
                .orElseThrow(() -> new ResourceNotFoundException("PlayerMatch", "matchId and playerId", matchId + " and " + playerId));
    }

    @Transactional
    public PlayerMatch updateTurn(Integer playerId, Integer matchId) {
    PlayerMatch toUpdate = playerMatchRepository.findByMatchIdAndPlayerId(matchId, playerId)
        .orElseThrow(() -> new ResourceNotFoundException("PlayerMatch", "matchId and playerId", matchId + " and " + playerId));

    toUpdate.setIsHisTurn(!toUpdate.getIsHisTurn());
    return playerMatchRepository.save(toUpdate);
    }

    @Transactional
    public PlayerMatch updateSpectator(Integer playerId, Integer matchId) {
    PlayerMatch toUpdate = playerMatchRepository.findByMatchIdAndPlayerId(matchId, playerId)
        .orElseThrow(() -> new ResourceNotFoundException("PlayerMatch", "matchId and playerId", matchId + " and " + playerId));

    toUpdate.setIsSpectator(!toUpdate.getIsSpectator());
    return playerMatchRepository.save(toUpdate);
    }

    @Transactional(readOnly = true)
    public List<String> getNonSpectatorUsernamesByMatchId(Integer matchId) {
        return playerMatchRepository.findNonSpectatorUsernamesByMatchId(matchId);
}

    @Transactional
    public void forfeitMatchBeforeStart(Integer playerId, Integer matchId) {
        PlayerMatch toDelete = playerMatchRepository.findByMatchIdAndPlayerId(matchId, playerId)
            .orElseThrow(() -> new ResourceNotFoundException("PlayerMatch", "matchId and playerId", matchId + " and " + playerId));
        if (toDelete.getMatch().getStatus().equals("CREATED")) {
            this.playerMatchRepository.delete(toDelete);
            return;
        }
        throw new IllegalStateException("Cannot forfeit match that has already started.");
    }


}
