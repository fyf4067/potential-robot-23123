package es.us.dp1.lx_xy_24_25.your_game_name.model.board;

import java.beans.Transient;
import java.util.List;

import org.hibernate.annotations.AttributeAccessor;

import es.us.dp1.lx_xy_24_25.your_game_name.model.BaseEntity;
import es.us.dp1.lx_xy_24_25.your_game_name.model.board.Tile;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.OneToMany;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@Entity @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Board extends BaseEntity {
    private String type;

    @OneToMany(mappedBy = "board", cascade = CascadeType.ALL, orphanRemoval = true)
    List<Tile> tiles;

    public void advanceBoard() {
        //assuming HORIZONTAL board with 3 rows and 7 columns
        //imagine having an actual matrix and shifting it down one space
        for (Tile t : tiles) {
            if (t.getCoordinate().getX()==0) tiles.remove(t);
            else t.getCoordinate().setX(t.getCoordinate().getX()-1);
        }
    }
    //in fact, heres a method for getting the matrix directly for frontend purposes
    @Transient
    public Tile[][] getMatrix() {
        Tile[][] matrix = new Tile[7][7]; // columns x rows
        for (Tile t : tiles) {
            if (t.getCoordinate().getX() < 7 && t.getCoordinate().getY() < 3)
                matrix[t.getCoordinate().getX()][t.getCoordinate().getY()] = t;
        }
        return matrix;
    }
}
