package es.us.dp1.lx_xy_24_25.your_game_name.model.playerMatch;

import es.us.dp1.lx_xy_24_25.your_game_name.model.match.Match;

import es.us.dp1.lx_xy_24_25.your_game_name.model.BaseEntity;
import es.us.dp1.lx_xy_24_25.your_game_name.user.User;
import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "player_match",
    uniqueConstraints = {
        @UniqueConstraint(columnNames = {"match_id", "player_id"})
    })
public class PlayerMatch extends BaseEntity {

    Boolean isHisTurn;
    Boolean isSpectator;
    Integer position;
    Integer score;
    
    @ManyToOne
    @JoinColumn(name = "player_id")
    private User player;

    @ManyToOne
    @JoinColumn(name = "match_id")
    private Match match;
    
}
