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
        res.add(new Tile(boardCapacity, TileType.EMPTY, false));
        res.add(new Tile(boardCapacity, TileType.EMPTY, false));
        res.add(new Tile(boardCapacity, TileType.EMPTY, false));
        res.add(new Tile(boardCapacity, TileType.EMPTY, false));
        res.add(new Tile(boardCapacity, TileType.EMPTY, false));
        res.add(new Tile(boardCapacity, TileType.EMPTY, false));
        res.add(new Tile(boardCapacity, TileType.EMPTY, false));
        //3 bear tiles
        res.add(new Tile(boardCapacity, TileType.BEAR, true));
        res.add(new Tile(boardCapacity, TileType.BEAR, true));
        res.add(new Tile(boardCapacity, TileType.BEAR, true));
        //5 eagle tiles
        res.add(new Tile(boardCapacity, TileType.EAGLE, false));
        res.add(new Tile(boardCapacity, TileType.EAGLE, false));
        res.add(new Tile(boardCapacity, TileType.EAGLE, false));
        res.add(new Tile(boardCapacity, TileType.EAGLE, false));
        res.add(new Tile(boardCapacity, TileType.EAGLE, false));
        //5 heron tiles
        res.add(new Tile(boardCapacity, TileType.BLUEHERON, false));
        res.add(new Tile(boardCapacity, TileType.BLUEHERON, false));
        res.add(new Tile(boardCapacity, TileType.BLUEHERON, false));
        res.add(new Tile(boardCapacity, TileType.BLUEHERON, false));
        res.add(new Tile(boardCapacity, TileType.BLUEHERON, false));
        //5 rock tiles
        res.add(new Tile(boardCapacity, TileType.ROCK, false));
        res.add(new Tile(boardCapacity, TileType.ROCK, false));
        res.add(new Tile(boardCapacity, TileType.ROCK, false));
        res.add(new Tile(boardCapacity, TileType.ROCK, false));
        res.add(new Tile(boardCapacity, TileType.ROCK, false));
        //4 wall tiles
        res.add(new Tile(boardCapacity, TileType.EMPTY, true));
        res.add(new Tile(boardCapacity, TileType.EMPTY, true));
        res.add(new Tile(boardCapacity, TileType.EMPTY, true));
        res.add(new Tile(boardCapacity, TileType.EMPTY, true));
        Collections.shuffle(res);
        return res;
    }
}
