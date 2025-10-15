package es.us.dp1.lx_xy_24_25.your_game_name.model.player;

import es.us.dp1.lx_xy_24_25.your_game_name.model.BaseEntity;
import es.us.dp1.lx_xy_24_25.your_game_name.model.utils.Metric;
import jakarta.persistence.Entity;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

    @Entity
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Achievement extends BaseEntity {
    private String name;
    private String photoUrl;
    private String description;
    private Integer threshold;
    private Metric metric;
    
}
