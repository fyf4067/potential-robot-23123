package es.us.dp1.lx_xy_24_25.your_game_name.model.board;

import java.util.List;

import es.us.dp1.lx_xy_24_25.your_game_name.model.BaseEntity;
import es.us.dp1.lx_xy_24_25.your_game_name.model.player.Player;
import es.us.dp1.lx_xy_24_25.your_game_name.model.utils.ChipColor;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Embedded;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

    @Entity
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Chip extends BaseEntity {

    @Enumerated(EnumType.STRING)
    private ChipColor color;

    private Integer value;

    @Embedded
    private Coordinate coordinate;

    @ManyToOne
    private Player player;

    @ManyToOne
    private Tile tile;

    @OneToMany(mappedBy = "chip", cascade = CascadeType.ALL)
    private List<Movement> movements;
}
