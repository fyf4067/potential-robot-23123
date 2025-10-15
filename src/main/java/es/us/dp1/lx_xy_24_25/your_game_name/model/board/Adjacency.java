package es.us.dp1.lx_xy_24_25.your_game_name.model.board;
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
public class Adjacency extends BaseEntity {

    @ManyToOne
    private Tile startTile;

    @ManyToOne
    private Tile finishTile;

    private boolean isObstacle;
}