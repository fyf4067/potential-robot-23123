package es.us.dp1.lx_xy_24_25.your_game_name.model.board;

import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

    @Embeddable
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Coordinate {
    private Integer x;
    private Integer y;
}
