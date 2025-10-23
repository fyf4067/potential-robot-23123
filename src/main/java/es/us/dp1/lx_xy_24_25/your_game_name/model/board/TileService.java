package es.us.dp1.lx_xy_24_25.your_game_name.model.board;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import es.us.dp1.lx_xy_24_25.your_game_name.model.utils.TileType;
import jakarta.validation.Valid;

@Service
public class TileService {
    
    TileRepository repo;
    @Autowired
    public TileService(TileRepository repo){
        this.repo = repo;
    }

    @Transactional(readOnly=true)
    List<Tile> getTiles(){
        return repo.findAll();
    }

    @Transactional(readOnly=true)
    public Tile getById(int id){
        Optional<Tile> res = repo.findById(id);
        return res.isPresent()?res.get():null;
    }

    @Transactional
    public Tile newTile(){
        return repo.save(new Tile());
    }

    @Transactional
    public Tile newTile(Integer capacity, TileType type, boolean isObstacle){
        return repo.save(new Tile(capacity, type, isObstacle));
    }

    @Transactional
    public Tile saveTile(@Valid Tile newTile){
        return repo.save(newTile);
    }

    @Transactional
    public void deleteBoardById(int id){
        repo.deleteById(id);
    }

    @Transactional
    public Tile setTileCoordinates(@Valid Tile tile, Integer x, Integer y){
        Coordinate coord = new Coordinate(x,y);
        tile.setCoordinate(coord);
        return repo.save(tile);
    }

    @Transactional
    //Method for getting a shuffled deck of tiles not including the start and end tiles
    //In total, there are 29 tiles in the deck with a random order (37 tiles w end and start tiles)
    //This means 9 complete board rows plus a final row of 2 to make space for end tiles 
    public List<Tile> getInitialDeck(Integer capacity){
        List<Tile> res = new ArrayList<Tile>();
        //7 basic tiles
        res.add(newTile(capacity, TileType.EMPTY, false));
        res.add(newTile(capacity, TileType.EMPTY, false));
        res.add(newTile(capacity, TileType.EMPTY, false));
        res.add(newTile(capacity, TileType.EMPTY, false));
        res.add(newTile(capacity, TileType.EMPTY, false));
        res.add(newTile(capacity, TileType.EMPTY, false));
        res.add(newTile(capacity, TileType.EMPTY, false));
        //3 bear tiles
        res.add(newTile(capacity, TileType.BEAR, false));
        res.add(newTile(capacity, TileType.BEAR, false));
        res.add(newTile(capacity, TileType.BEAR, false));
        //5 eagle tiles
        res.add(newTile(capacity, TileType.EAGLE, false));
        res.add(newTile(capacity, TileType.EAGLE, false));
        res.add(newTile(capacity, TileType.EAGLE, false));
        res.add(newTile(capacity, TileType.EAGLE, false));
        res.add(newTile(capacity, TileType.EAGLE, false));
        //5 heron tiles
        res.add(newTile(capacity, TileType.BLUEHERON, false));
        res.add(newTile(capacity, TileType.BLUEHERON, false));
        res.add(newTile(capacity, TileType.BLUEHERON, false));
        res.add(newTile(capacity, TileType.BLUEHERON, false));
        res.add(newTile(capacity, TileType.BLUEHERON, false));
        //5 rock tiles
        res.add(newTile(capacity, TileType.ROCK, false));
        res.add(newTile(capacity, TileType.ROCK, false));
        res.add(newTile(capacity, TileType.ROCK, false));
        res.add(newTile(capacity, TileType.ROCK, false));
        res.add(newTile(capacity, TileType.ROCK, false));
        //4 wall tiles
        res.add(newTile(capacity, TileType.EMPTY, true));
        res.add(newTile(capacity, TileType.EMPTY, true));
        res.add(newTile(capacity, TileType.EMPTY, true));
        res.add(newTile(capacity, TileType.EMPTY, true));
        Collections.shuffle(res);
        return res;
    }
}
