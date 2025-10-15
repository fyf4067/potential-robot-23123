package es.us.dp1.lx_xy_24_25.your_game_name.model.player;

import java.util.List;

import com.fasterxml.jackson.databind.deser.DataFormatReaders.Match;

import es.us.dp1.lx_xy_24_25.your_game_name.model.BaseEntity;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

    @Entity
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Player extends BaseEntity {

    private boolean isTurn;
    private Integer idMatch;

    @ManyToMany
    private List<Achievement> achievements;

    @OneToOne(mappedBy = "player", cascade = CascadeType.ALL)
    private State state;

    @OneToMany(mappedBy = "player", cascade = CascadeType.ALL)
    private List<Leaderboard> leaderboardEntries;

    @ManyToMany
    @JoinTable(
        name = "player_match",
        joinColumns = @JoinColumn(name = "player_id"),
        inverseJoinColumns = @JoinColumn(name = "match_id")
    )
    private List<Match> matches;
}
