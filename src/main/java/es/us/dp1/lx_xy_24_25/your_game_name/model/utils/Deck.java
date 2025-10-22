package es.us.dp1.lx_xy_24_25.your_game_name.model.utils;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

import es.us.dp1.lx_xy_24_25.your_game_name.model.board.Board;
import es.us.dp1.lx_xy_24_25.your_game_name.model.board.Tile;

public class Deck {
    public static List<Tile>getDeck(Integer boardCapacity, Board board){
        //An upstream deck consists of:
        //4 start tiles (not included in deck)
        //7 basic tiles
        //3 bear tiles
        //5 eagle tiles
        //5 heron tiles
        //5 rock tiles
        //4 wall tiles
        //4 end tiles (not included in deck)
        //In total, there are 29 tiles in the deck with a random order (37 tiles w end and start tiles)
        //This means 9 complete board rows plus a final row of 2 to make space for end tiles 
        List<Tile> res = new ArrayList<Tile>();
        //7 basic tiles
        res.add(new Tile(boardCapacity, TileType.EMPTY, false, board));
        res.add(new Tile(boardCapacity, TileType.EMPTY, false, board));
        res.add(new Tile(boardCapacity, TileType.EMPTY, false, board));
        res.add(new Tile(boardCapacity, TileType.EMPTY, false, board));
        res.add(new Tile(boardCapacity, TileType.EMPTY, false, board));
        res.add(new Tile(boardCapacity, TileType.EMPTY, false, board));
        res.add(new Tile(boardCapacity, TileType.EMPTY, false, board));
        //3 bear tiles
        res.add(new Tile(boardCapacity, TileType.BEAR, true, board));
        res.add(new Tile(boardCapacity, TileType.BEAR, true, board));
        res.add(new Tile(boardCapacity, TileType.BEAR, true, board));
        //5 eagle tiles
        res.add(new Tile(boardCapacity, TileType.EAGLE, false, board));
        res.add(new Tile(boardCapacity, TileType.EAGLE, false, board));
        res.add(new Tile(boardCapacity, TileType.EAGLE, false, board));
        res.add(new Tile(boardCapacity, TileType.EAGLE, false, board));
        res.add(new Tile(boardCapacity, TileType.EAGLE, false, board));
        //5 heron tiles
        res.add(new Tile(boardCapacity, TileType.BLUEHERON, false, board));
        res.add(new Tile(boardCapacity, TileType.BLUEHERON, false, board));
        res.add(new Tile(boardCapacity, TileType.BLUEHERON, false, board));
        res.add(new Tile(boardCapacity, TileType.BLUEHERON, false, board));
        res.add(new Tile(boardCapacity, TileType.BLUEHERON, false, board));
        //5 rock tiles
        res.add(new Tile(boardCapacity, TileType.ROCK, false, board));
        res.add(new Tile(boardCapacity, TileType.ROCK, false, board));
        res.add(new Tile(boardCapacity, TileType.ROCK, false, board));
        res.add(new Tile(boardCapacity, TileType.ROCK, false, board));
        res.add(new Tile(boardCapacity, TileType.ROCK, false, board));
        //4 wall tiles
        res.add(new Tile(boardCapacity, TileType.EMPTY, true, board));
        res.add(new Tile(boardCapacity, TileType.EMPTY, true, board));
        res.add(new Tile(boardCapacity, TileType.EMPTY, true, board));
        res.add(new Tile(boardCapacity, TileType.EMPTY, true, board));
        Collections.shuffle(res);
        return res;
    }
}
