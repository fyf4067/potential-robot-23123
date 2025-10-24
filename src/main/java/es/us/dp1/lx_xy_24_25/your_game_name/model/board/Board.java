package es.us.dp1.lx_xy_24_25.your_game_name.model.board;

import java.beans.Transient;
import java.util.Iterator;
import java.util.List;

import org.hibernate.annotations.AttributeAccessor;

import es.us.dp1.lx_xy_24_25.your_game_name.model.BaseEntity;
import es.us.dp1.lx_xy_24_25.your_game_name.model.utils.TileType;
import jakarta.persistence.CascadeType;
import jakarta.persistence.ElementCollection;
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

    //TODO player list (depending on match), movement count, round and turn control
    @OneToMany(targetEntity = Tile.class, cascade = CascadeType.ALL, orphanRemoval = true)
    List<Tile> tiles;
    
    @ElementCollection
    List<Tile> deck;

    public Board(List<Tile> tiles){
        this.deck=tiles;
    }
    public void advanceBoard() {
        //assuming HORIZONTAL board with 3 rows and 7 columns
        //imagine having an actual matrix and shifting it down one space
        Iterator<Tile> iterator = tiles.iterator();
        while (iterator.hasNext()) {
            Tile tile = iterator.next();
            if (tile.getCoordinate().getX() == 0) {
                iterator.remove();
            } else {
                tile.getCoordinate().setX(tile.getCoordinate().getX() - 1);
            }
        }
    }
    //in fact, heres a method for getting the matrix directly for frontend purposes
    @Transient
    public Tile[][] getMatrix() {
        Tile[][] matrix = new Tile[7][3]; // columns x rows
        for (Tile t : tiles) {
            if (t.getCoordinate().getX() < 7 && t.getCoordinate().getY() < 3)
                matrix[t.getCoordinate().getX()][t.getCoordinate().getY()] = t;
        }
        return matrix;
    }

    //consider moving these methods to board service
    public void moveChip(Chip chip, Tile startTile, Tile endTile, Boolean isJump){
        //CURRENTLY DOESNT KEEP A MOVEMENT COUNT
        if(tiles.contains(endTile)&&tiles.contains(startTile)
        &&startTile.getChips().contains(chip)
        &&endTile.getCapacity()<=endTile.getChips().size()
        &&endTile.getCoordinate().getX()>=startTile.getCoordinate().getX()){
            Tile newStartTile = startTile;
            List<Chip> newStartChips = startTile.getChips();
            newStartChips.remove(newStartChips.indexOf(chip));
            newStartTile.setChips(newStartChips);
            tiles.set(tiles.indexOf(startTile),newStartTile);
            List<Chip> newEndChips = endTile.getChips();
            newEndChips.add(chip);
            Tile newEndTile = endTile;
            newEndTile.setChips(newEndChips);
            tiles.set(tiles.indexOf(endTile), newEndTile);
            if(newEndTile.getType().equals(TileType.EAGLE)){
                //EAGLE CHECK: if eagle, eat chip and turn the tile into an empty one
                Integer ind = tiles.indexOf(newEndTile);
                newEndTile.setType(TileType.EMPTY);
                tiles.set(ind, newEndTile);
                eatChip(chip);
            } else if(newEndTile.getType().equals(TileType.BEAR)){
                //BEAR CHECK: check if there the movement type is jump, if true, eat chip
                if(isJump) eatChip(chip);
            }
        }
    }
    public void eatChip(Chip chip){
        for(Tile t:tiles){
            if(t.getChips().contains(chip)){
                List<Chip> chips = t.getChips();
                //PREVENTS NEGATIVE INTEGERS AND SOLVES CHIPS WITH MORE FISH THAN POSSIBLE
                if(chip.getNumSalmons()<=1) chips.remove(chips.indexOf(chip));
                else{
                    Integer index = chips.indexOf(chip);
                    chip.setNumSalmons(1);
                    chips.set(index, chip);
                }
                t.setChips(chips);
            }
        }
    }
}
