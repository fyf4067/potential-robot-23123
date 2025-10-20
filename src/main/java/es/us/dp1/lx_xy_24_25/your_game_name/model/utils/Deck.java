package es.us.dp1.lx_xy_24_25.your_game_name.model.utils;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

import es.us.dp1.lx_xy_24_25.your_game_name.model.board.Board;
import es.us.dp1.lx_xy_24_25.your_game_name.model.board.Tile;

public class Deck {
    public static List<Tile>getDeck(Integer boardCapacity, Board board){
        List<Tile> res = new ArrayList<Tile>();
        Tile basic = new Tile(boardCapacity, TileType.EMPTY, false, board);
        Tile bear = new Tile(boardCapacity, TileType.BEAR, false, board);
        Tile eagle = new Tile(boardCapacity, TileType.EAGLE, false, board);
        Tile heron = new Tile(boardCapacity, TileType.BLUEHERON, false, board);
        Tile rock = new Tile(boardCapacity, TileType.ROCK, true, board);
        Collections.shuffle(res);
        return res;
    }
}
