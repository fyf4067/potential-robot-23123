package es.us.dp1.lx_xy_24_25.your_game_name.model.board;

import java.util.ArrayList;
import java.util.List;

import es.us.dp1.lx_xy_24_25.your_game_name.model.BaseEntity;
import es.us.dp1.lx_xy_24_25.your_game_name.model.board.Board;
import es.us.dp1.lx_xy_24_25.your_game_name.model.utils.TileType;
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
public class Tile extends BaseEntity {

    private Integer capacity;
    private boolean isStart;
    private boolean isEnd;

    public Tile(Integer capacity, TileType type, Boolean isRock, Board board){
        this(capacity, false, false, type, 0, null, board, new ArrayList<Chip>(), new ArrayList<Adjacency>());
    }

    @Enumerated(EnumType.STRING)
    private TileType type;

    private Integer orientation;

    @Embedded
    private Coordinate coordinate;

    @ManyToOne
    private Board board;

    @OneToMany(mappedBy = "tile", cascade = CascadeType.ALL)
    private List<Chip> chips;

    @OneToMany(mappedBy = "startTile", cascade = CascadeType.ALL)
    private List<Adjacency> adjacencies;
}
