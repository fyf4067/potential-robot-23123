package es.us.dp1.lx_xy_24_25.your_game_name.model.board;

import java.util.ArrayList;
import java.util.List;

import es.us.dp1.lx_xy_24_25.your_game_name.model.BaseEntity;
import es.us.dp1.lx_xy_24_25.your_game_name.model.utils.TileType;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Embedded;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.JoinColumn;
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
    private boolean isObstacle;
    
    public Tile(Integer capacity, TileType type, Boolean isObstacle){
        this(capacity, false, false,isObstacle, type, 0, null, new ArrayList<Chip>());
    }

    @Enumerated(EnumType.STRING)
    private TileType type;

    private Integer orientation;
    /*ORIENTATION GUIDE (WALL POSITIONS):
                      / \\    / \     / \     / \    // \   // \\
  BOARD BEGINNING<-  | 0 ||  | 1 ||  | 2 |  || 3 |  || 4 |  | 5 |  -> BOARD END
                      \ /     \ //   \\ //   \\ /     \ /    \ /
    INTEGER REPRESENTS THE OBSTACLE WALL NUMBER AND THE N+1 OBSTACLE WALL NUMBER
                      */
    //HEXAGONS, YOU CAN ONLY NAVIGATE IN THE SAME COLUMN FROM EDGE TO CENTRE
    @Embedded
    private Coordinate coordinate;

    //remove. board relation already checked in board
    /*@ManyToOne
    private Board board;*/

    @OneToMany(targetEntity = Chip.class, cascade = CascadeType.ALL)
    private List<Chip> chips;

    public boolean isAdjacent(Tile tile){
        //Checks if horizontal and vertical distances are less than 2,
        //that the objective tile is navigable (can't go backwards in board)
        //AND that they aren't in the same coordinates.
        boolean res = Math.abs(this.getCoordinate().getX()-tile.getCoordinate().getX())<=1 &&
        Math.abs(this.getCoordinate().getY()-tile.getCoordinate().getY())<=1 &&
        this.getCoordinate().getX()<=tile.getCoordinate().getX();
        if(res){
            //if distance is less than 2, 2 cases: 
            //middle tiles can navigate all 3 next row's tiles
            //edge tiles can only navigate to the same row's middle tile or next row's same edge tile
            if(this.getCoordinate().getY().equals(1)){
                res = tile.getCoordinate().getX().equals(this.getCoordinate().getX()+1);
            } else {
                //check if this is in the same column as the tile, and the tile is a middle tile
                res = (tile.getCoordinate().getX().equals(this.getCoordinate().getX()) && tile.getCoordinate().getY().equals(1)) ||
                //or if this is in the same row as the tile, and the tile is in the inmediate next row
                (tile.getCoordinate().getY().equals(this.getCoordinate().getY())&&tile.getCoordinate().getX().equals(this.getCoordinate().getX()+1));
            }
        }
        return res &&
        !this.getCoordinate().equals(tile.getCoordinate());
    }
    public Integer getAdjacentWall(Tile tile){
        //colliding wall is integer from 0 to 2, represents all possible colliding navigable walls from top to bottom
        //WE ASSUME THEY'RE ADJACENT ACCORDING TO PREVIOUS FUNCTION
        Integer collidingWall = null;
        if(this.getCoordinate().getX().equals(tile.getCoordinate().getX())){
            //if they are in the same column, check which is below the other
            //colliding wall will be either top (0) or bottom(2)
            collidingWall = this.getCoordinate().getY()<tile.getCoordinate().getY() ? 0:2;
        } else{
            //if they are NOT in the same column they are necessarily in adjacent columns
            //that necessarily means they collide horizontally (1)
            collidingWall = 1;
        }
        return collidingWall;
    }
}
