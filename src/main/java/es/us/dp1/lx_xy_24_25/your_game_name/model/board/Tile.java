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

    public Tile(Integer capacity, TileType type, Boolean isObstacle, Board board){
        this(capacity, false, false,isObstacle, type, 0, null, board, new ArrayList<Chip>());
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

    //study if possible to use id instead, maybe simplifies board and deck creation
    //remove board condition already checked
    @ManyToOne
    private Board board;

    @OneToMany(mappedBy = "tile", cascade = CascadeType.ALL)
    private List<Chip> chips;

    //move to service for sure
    public List<Adjacency> getAdjacencies(List<Tile> tiles){
        List<Adjacency> res = new ArrayList<Adjacency>();
        for(Tile t:tiles){
            if(isAdjacent(t)){
                if(!(this.isObstacle&&t.isObstacle)) res.add(new Adjacency(this, t, false));
                else{
                    Integer adjacentWall = getAdjacentWall(t);
                    //CHECK IF WALL COINCIDES WITH ORIENTATION ACCORDING TO PREVIOUS GRAPH
                    //this means if wall equals to orientation or wall equals to (orientation + 1) (modulo 5)
                    boolean isWall = this.isObstacle ? adjacentWall.equals(this.getOrientation())||adjacentWall.equals((this.getOrientation()+1)%5):false;
                    //when obstacle is in next tile, same check but wall +3 to check with opposite wall (the wall of the next tile thats adjacent to our tile)
                    isWall = t.isObstacle ? adjacentWall.equals(this.getOrientation()-3)||adjacentWall.equals((this.getOrientation()+1-3)%5)||isWall:isWall;
                    res.add(new Adjacency(this, t, isWall));
                }
            }
        }
        
        return res;
    }
    private boolean isAdjacent(Tile tile){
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
    private Integer getAdjacentWall(Tile tile){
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
