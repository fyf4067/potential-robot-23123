package es.us.dp1.lx_xy_24_25.your_game_name.model.board;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import es.us.dp1.lx_xy_24_25.your_game_name.model.board.Tile;
import es.us.dp1.lx_xy_24_25.your_game_name.model.utils.Deck;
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
        //We need to generate the deck of tiles
        return repo.save(new Board());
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
        /*Chip chip = chipRepository.findById(chipId).orElseThrow(...);
        Tile startTile = tileRepository.findById(startTileId).orElseThrow(...);
        Tile endTile = tileRepository.findById(endTileId).orElseThrow(...);
        CONSIDER USING IDS IN PETITION INSTEAD OF CONSTRUCTED ITEMS*/
        Board board = repo.findById(boardId).orElseThrow(()->new IllegalArgumentException("Board not found with id: "+boardId));
        board.moveChip(chip, start, end, null);
        repo.save(board);
    }
}
