package es.us.dp1.lx_xy_24_25.your_game_name.model.match;

import java.util.List;

import es.us.dp1.lx_xy_24_25.your_game_name.model.BaseEntity;
import es.us.dp1.lx_xy_24_25.your_game_name.model.board.Tile;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.OneToMany;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


    @Entity
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Board extends BaseEntity {
    private String type;

    @OneToMany(mappedBy = "board", cascade = CascadeType.ALL)
    private List<Tile> tiles;
}
