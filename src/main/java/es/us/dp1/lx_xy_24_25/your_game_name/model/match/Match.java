package es.us.dp1.lx_xy_24_25.your_game_name.model.match;

import java.time.LocalDateTime;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import es.us.dp1.lx_xy_24_25.your_game_name.model.BaseEntity;
import es.us.dp1.lx_xy_24_25.your_game_name.model.board.Board;
import es.us.dp1.lx_xy_24_25.your_game_name.user.User;
import es.us.dp1.lx_xy_24_25.your_game_name.model.playerMatch.PlayerMatch;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

    @Entity
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Match extends BaseEntity {

    private String status;
    @Column(unique = true)
    private String name;
    @Column(nullable = true)
    private String password;
    
    @Min(2)
    @Max(5)
    private Integer maxPlayers;

    public void setMaxPlayers(Integer maxPlayers) {
    if (maxPlayers < 2 || maxPlayers > 5) {
        throw new IllegalArgumentException("maxPlayers debe estar entre 2 y 5");
    }
    this.maxPlayers = maxPlayers;
    }

    private LocalDateTime createdAt;
    private LocalDateTime startedAt;
    private LocalDateTime finishedAt;

    @OneToMany(mappedBy = "match", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<PlayerMatch> playerMatches;

    @OneToOne(cascade = CascadeType.ALL)
    @JsonIgnore
    private Board board;
}
