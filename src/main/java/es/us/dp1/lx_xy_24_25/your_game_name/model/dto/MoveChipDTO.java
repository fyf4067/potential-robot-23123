package es.us.dp1.lx_xy_24_25.your_game_name.model.dto;

import es.us.dp1.lx_xy_24_25.your_game_name.model.board.Chip;
import es.us.dp1.lx_xy_24_25.your_game_name.model.board.Tile;
import lombok.Getter;
import lombok.Setter;

@Getter@Setter
public class MoveChipDTO {
    private Integer chipId;
    private Integer startTileId;
    private Integer endTileId;
    private Boolean isJump;
}
