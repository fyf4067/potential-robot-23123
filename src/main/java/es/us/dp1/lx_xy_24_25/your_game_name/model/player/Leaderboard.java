package es.us.dp1.lx_xy_24_25.your_game_name.model.player;

import es.us.dp1.lx_xy_24_25.your_game_name.model.match.Match;
import es.us.dp1.lx_xy_24_25.your_game_name.user.User;
import es.us.dp1.lx_xy_24_25.your_game_name.model.BaseEntity;
import jakarta.persistence.Entity;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

    @Entity
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Leaderboard extends BaseEntity {
    private Integer position;

    @ManyToOne
    private User player;

    @ManyToOne
    private Match match;
}
