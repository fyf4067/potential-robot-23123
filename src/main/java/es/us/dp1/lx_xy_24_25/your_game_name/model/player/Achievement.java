package es.us.dp1.lx_xy_24_25.your_game_name.model.player;

import java.util.List;

import es.us.dp1.lx_xy_24_25.your_game_name.model.BaseEntity;
import es.us.dp1.lx_xy_24_25.your_game_name.model.userAchievement.UserAchievement;
import es.us.dp1.lx_xy_24_25.your_game_name.model.utils.Metric;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.OneToMany;
import jakarta.validation.constraints.NotNull;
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

    @NotNull
    @Enumerated(EnumType.STRING)
    private Metric metric;

    @NotNull
    private Integer threshold;

    @OneToMany(mappedBy = "achievement")
    private List<UserAchievement> userAchievements;
    
}
