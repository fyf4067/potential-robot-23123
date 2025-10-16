package es.us.dp1.lx_xy_24_25.your_game_name.model.match;

import java.time.LocalDateTime;
import java.util.List;

import es.us.dp1.lx_xy_24_25.your_game_name.model.BaseEntity;
import es.us.dp1.lx_xy_24_25.your_game_name.model.player.Player;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.OneToOne;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

    @Entity
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Match extends BaseEntity {

    private String name;
    private String password;
    private LocalDateTime createdAt;
    private LocalDateTime startedAt;
    private LocalDateTime finishedAt;

    @OneToOne(cascade = CascadeType.ALL)
    private Board board;

    @ManyToMany(mappedBy = "matches")
    private List<Player> players;
}
