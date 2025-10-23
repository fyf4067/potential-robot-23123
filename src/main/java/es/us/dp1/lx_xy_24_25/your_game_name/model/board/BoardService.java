package es.us.dp1.lx_xy_24_25.your_game_name.model.board;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jakarta.validation.Valid;

@Service
public class BoardService {
    
    BoardRepository repo;
    @Autowired
    public BoardService(BoardRepository repo){
        this.repo=repo;
    }
    
    @Transactional(readOnly = true)    
    List<Board> getBoards(){
        return repo.findAll();
    }
    
    @Transactional(readOnly = true)    
    public Board getById(int id){
        Optional<Board> result=repo.findById(id);
        return result.isPresent()?result.get():null;
    }

    @Transactional
    public Board newBoard() {
        return repo.save(new Board());
    }

    @Transactional
    public Board newBoard(List<Tile> deck){
        return repo.save(new Board(deck));
    }

    @Transactional
    public Board saveBoard(@Valid Board newBoard) {
        return repo.save(newBoard);
    }
    
    @Transactional
    public void deleteBoardById(int id){
        repo.deleteById(id);
    }

    @Transactional
    public void advanceBoard(Integer boardId){
        Board board = repo.findById(boardId).orElseThrow(()->new IllegalArgumentException("Board not found with id: "+boardId));
        board.advanceBoard();
        repo.save(board);
    }

    @Transactional
    public void moveChip(Integer boardId, Chip chip, Tile start, Tile end, boolean isJump){
        Board board = repo.findById(boardId).orElseThrow(()->new IllegalArgumentException("Board not found with id: "+boardId));
        board.moveChip(chip, start, end, null);
        repo.save(board);
    }

    @Transactional
    public List<Adjacency> getAdjacencies(Integer boardId, Tile tile){
        Board board = repo.findById(boardId).orElseThrow(()->new IllegalArgumentException("Board not found with id: "+boardId));
        List<Tile> tiles = board.getTiles();
        List<Adjacency> res = new ArrayList<Adjacency>();
        for(Tile t:tiles){
            if(tile.isAdjacent(t)){
                if(!(tile.isObstacle()&&t.isObstacle())) res.add(new Adjacency(tile, t, false));
                else{
                    Integer adjacentWall = tile.getAdjacentWall(t);
                    //CHECK IF WALL COINCIDES WITH ORIENTATION ACCORDING TO PREVIOUS GRAPH
                    //this means if wall equals to orientation or wall equals to (orientation + 1) (modulo 5)
                    boolean isWall = tile.isObstacle() ? adjacentWall.equals(tile.getOrientation())||adjacentWall.equals((tile.getOrientation()+1)%5):false;
                    //when obstacle is in next tile, same check but wall +3 to check with opposite wall (the wall of the next tile thats adjacent to our tile)
                    isWall = tile.isObstacle() ? adjacentWall.equals(tile.getOrientation()-3)||adjacentWall.equals((tile.getOrientation()+1-3)%5)||isWall:isWall;
                    res.add(new Adjacency(tile, t, isWall));
                }
            }
        }
        return res;
    }
}
