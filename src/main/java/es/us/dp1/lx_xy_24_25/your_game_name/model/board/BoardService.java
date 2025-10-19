package es.us.dp1.lx_xy_24_25.your_game_name.model.board;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import es.us.dp1.lx_xy_24_25.your_game_name.model.board.Tile;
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
    public Board saveBoard(@Valid Board newBoard) {
        return repo.save(newBoard);
    }
    
    @Transactional
    public void deleteBoardById(int id){
        repo.deleteById(id);
    }

}
