package es.us.dp1.lx_xy_24_25.your_game_name.model.board;

import es.us.dp1.lx_xy_24_25.your_game_name.model.BaseEntity;
import es.us.dp1.lx_xy_24_25.your_game_name.model.utils.MovementType;
import jakarta.persistence.AttributeOverride;
import jakarta.persistence.AttributeOverrides;
import jakarta.persistence.Column;
import jakarta.persistence.Embedded;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

    @Entity
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Movement extends BaseEntity {

    @Enumerated(EnumType.STRING)
    private MovementType type;

    @Embedded
    @AttributeOverrides({
        @AttributeOverride(name = "x", column = @Column(name = "start_x")),
        @AttributeOverride(name = "y", column = @Column(name = "start_y"))
    })
    private Coordinate startPosition;

    @Embedded
    @AttributeOverrides({
        @AttributeOverride(name = "x", column = @Column(name = "finish_x")),
        @AttributeOverride(name = "y", column = @Column(name = "finish_y"))
    })
    private Coordinate finishPosition;

    @ManyToOne
    private Chip chip;
}
