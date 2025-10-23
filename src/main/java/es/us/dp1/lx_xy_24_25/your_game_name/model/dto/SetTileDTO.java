package es.us.dp1.lx_xy_24_25.your_game_name.model.dto;

import lombok.Getter;
import lombok.Setter;

@Getter @Setter
public class SetTileDTO {
    private Integer tileId;
    private Integer x;
    private Integer y;
    private Integer orientation;
}
