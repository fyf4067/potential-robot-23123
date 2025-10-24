package es.us.dp1.lx_xy_24_25.your_game_name.model.playerMatch;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface PlayerMatchRepository extends JpaRepository<PlayerMatch, Integer> {

    List<PlayerMatch> findByPlayerId(Integer playerId);

    List<PlayerMatch> findByMatchId(Integer matchId);

    Optional<PlayerMatch> findById(Integer id);

    @Query("SELECT COUNT(pm) FROM PlayerMatch pm WHERE pm.player.username = :username AND pm.position = 1")
    Long countWinsByUsername(@Param("username") String username);

    @Query("SELECT COUNT(pm) FROM PlayerMatch pm WHERE pm.player.username = :username")
    Long countMatchesByUsername(@Param("username") String username);

    @Query("SELECT SUM(pm.score) FROM PlayerMatch pm WHERE pm.player.username = :username")
    Long sumScoreByUsername(@Param("username") String username);

    @Query("SELECT pm FROM PlayerMatch pm WHERE pm.match.id = :matchId AND pm.player.id = :playerId")
    Optional<PlayerMatch> findByMatchIdAndPlayerId(@Param("matchId") Integer matchId, @Param("playerId") Integer playerId);

    @Query("SELECT pm.player.username FROM PlayerMatch pm WHERE pm.match.id = :matchId AND pm.isSpectator = false")
    List<String> findNonSpectatorUsernamesByMatchId(@Param("matchId") Integer matchId);

    @Query("""
    SELECT COUNT(pm) > 0
    FROM PlayerMatch pm
    WHERE pm.player.id = :playerId
    AND pm.match.status <> 'FINISHED'
    """)
    boolean existsByPlayerInActiveMatch(@Param("playerId") Integer playerId);



}
