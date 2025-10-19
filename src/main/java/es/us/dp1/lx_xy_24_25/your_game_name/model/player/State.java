package es.us.dp1.lx_xy_24_25.your_game_name.model.player;

import java.time.LocalDateTime;

import es.us.dp1.lx_xy_24_25.your_game_name.model.BaseEntity;
import es.us.dp1.lx_xy_24_25.your_game_name.user.User;
import jakarta.persistence.Entity;
import jakarta.persistence.OneToOne;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

    @Entity
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class State extends BaseEntity {
    private LocalDateTime timePlayed;
    private Integer numGamesPlayed;
    private Integer numGamesWon;

    @OneToOne
    private User player;
}
