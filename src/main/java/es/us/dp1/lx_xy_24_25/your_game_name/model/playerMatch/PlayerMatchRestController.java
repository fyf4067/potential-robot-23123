package es.us.dp1.lx_xy_24_25.your_game_name.model.playerMatch;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import es.us.dp1.lx_xy_24_25.your_game_name.exceptions.ResourceNotFoundException;
import es.us.dp1.lx_xy_24_25.your_game_name.util.RestPreconditions;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/player-matches")
@Tag(name = "Player Matches", description = "The Player-Match management API")
@SecurityRequirement(name = "bearerAuth")
public class PlayerMatchRestController {

    private final PlayerMatchService playerMatchService;

    @Autowired
    public PlayerMatchRestController(PlayerMatchService playerMatchService) {
        this.playerMatchService = playerMatchService;
    }

    @GetMapping
    public ResponseEntity<List<PlayerMatch>> findAll() {
        List<PlayerMatch> allPlayerMatches = playerMatchService.findAll();
        return new ResponseEntity<>(allPlayerMatches, HttpStatus.OK);
    }

    @GetMapping("/match/{matchId}")
    public ResponseEntity<List<PlayerMatch>> findByMatchId(@PathVariable("matchId") int matchId) {
        List<PlayerMatch> matchPlayers = playerMatchService.findByMatchId(matchId);
        if (matchPlayers.isEmpty()) {
            throw new ResourceNotFoundException("No se encontraron jugadores para la partida con id " + matchId);
        }
        return new ResponseEntity<>(matchPlayers, HttpStatus.OK);
    }

    @GetMapping("/wins/{name}")
    public ResponseEntity<Long> getWinsByPlayer(@PathVariable String name) {
        Long wins = playerMatchService.countWinsByUsername(name);
        return ResponseEntity.ok(wins);
    }

    @GetMapping("/matches/{name}")
    public ResponseEntity<Long> getMatchesByUsername(@PathVariable String name) {
        Long matches = playerMatchService.countMatchesByUsername(name);
        return ResponseEntity.ok(matches);
    }

    @GetMapping("/score/{name}")
    public ResponseEntity<Long> sumScoreByUsername(@PathVariable String name) {
        Long score = playerMatchService.sumScoreByUsername(name);
        return ResponseEntity.ok(score);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePlayerMatch(@PathVariable Integer id) {
        playerMatchService.deletePlayerMatch(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping(value = "{id}")
	@ResponseStatus(HttpStatus.OK)
	public ResponseEntity<PlayerMatch> update(@PathVariable("id") Integer id, @RequestBody @Valid PlayerMatch user) {
		RestPreconditions.checkNotNull(playerMatchService.findPlayerMatch(id), "PlayerMatch", "ID", id);
		return new ResponseEntity<>(this.playerMatchService.updatePlayerMatch(user, id), HttpStatus.OK);
	}

    @GetMapping("/{id}")
    public ResponseEntity<PlayerMatch> findById(@PathVariable("id") Integer id) {
		return new ResponseEntity<>(playerMatchService.findPlayerMatch(id), HttpStatus.OK);
	}

    @GetMapping("/countMatches/{matchId}")
    public ResponseEntity<Integer> getPlayersByMatch(@PathVariable("matchId") Integer matchId) {
        Integer wins = playerMatchService.countPlayersByMatch(matchId);
        return ResponseEntity.ok(wins);
    }

    @PostMapping
	@ResponseStatus(HttpStatus.CREATED)
	public ResponseEntity<PlayerMatch> create(@RequestBody @Valid PlayerMatch playerMatch) {
		PlayerMatch savedPlayerMatch = playerMatchService.newPlayerMatch(playerMatch);
		return new ResponseEntity<>(savedPlayerMatch, HttpStatus.CREATED);
	}

    @DeleteMapping("/match/{matchId}/player/{playerId}")
    public ResponseEntity<Void> deleteByMatchIdAndPlayerId(@PathVariable("matchId") Integer matchId, @PathVariable("playerId") Integer playerId) {
        PlayerMatch toDelete = playerMatchService.findByMatchIdAndPlayerId(matchId, playerId);
        playerMatchService.deletePlayerMatch(toDelete.getId());
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/turn/{matchId}/{playerId}")
	@ResponseStatus(HttpStatus.OK)
	public ResponseEntity<PlayerMatch> changeTurn(@PathVariable("matchId") Integer matchId, @PathVariable("playerId") Integer playerId) {
		return new ResponseEntity<>(this.playerMatchService.updateTurn(playerId, matchId), HttpStatus.OK);
	}

    @PutMapping("/spectate/{matchId}/{playerId}")
	@ResponseStatus(HttpStatus.OK)
	public ResponseEntity<PlayerMatch> changeSpectate(@PathVariable("matchId") Integer matchId, @PathVariable("playerId") Integer playerId) {
		return new ResponseEntity<>(this.playerMatchService.updateSpectator(playerId, matchId), HttpStatus.OK);
	}

    @GetMapping("/match/{matchId}/players")
    public ResponseEntity<List<String>> getNonSpectatorPlayers(@PathVariable("matchId") Integer matchId) {
    List<String> usernames = playerMatchService.getNonSpectatorUsernamesByMatchId(matchId);

    if (usernames.isEmpty()) {
        throw new ResourceNotFoundException("No players found for this id: " + matchId);
    }

    return ResponseEntity.ok(usernames);
}

    @DeleteMapping("/forfeit/{matchId}/{playerId}")
    public ResponseEntity<Void> forfeitMatch(@PathVariable("matchId") Integer matchId, @PathVariable("playerId") Integer playerId) {
        playerMatchService.forfeitMatchBeforeStart(playerId, matchId);
        return ResponseEntity.noContent().build();
    }

}
