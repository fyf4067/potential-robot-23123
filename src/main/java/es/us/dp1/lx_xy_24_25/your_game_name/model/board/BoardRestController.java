package es.us.dp1.lx_xy_24_25.your_game_name.model.board;

import java.util.List;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import es.us.dp1.lx_xy_24_25.your_game_name.exceptions.BadRequestException;
import es.us.dp1.lx_xy_24_25.your_game_name.exceptions.ResourceNotFoundException;
import es.us.dp1.lx_xy_24_25.your_game_name.model.board.Tile;
import es.us.dp1.lx_xy_24_25.your_game_name.model.dto.MoveChipDTO;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/board")
@Tag(name = "Boards", description = "The Board management API")
public class BoardRestController {
    
    private final BoardService boardService;
    @Autowired
	public BoardRestController(BoardService service) {
		this.boardService = service;
	}

    @GetMapping
	public ResponseEntity<List<Board>> findAll() {
		return new ResponseEntity<>((List<Board>) boardService.getBoards(), HttpStatus.OK);
	}

	@GetMapping("/{id}")
	public ResponseEntity<Board> findBoard(@PathVariable("id") int id){
		Board boardToGet=boardService.getById(id);
		if(boardToGet==null)
			throw new ResourceNotFoundException("Board with id "+id+" not found!");
		return new ResponseEntity<Board>(boardToGet, HttpStatus.OK);
	}

	@PostMapping
	public ResponseEntity<Board> createBoard(BindingResult br){ 
		Board result=null;
		if(!br.hasErrors())
			result=boardService.newBoard();
		else
			throw new BadRequestException(br.getAllErrors());
		return new ResponseEntity<>(result,HttpStatus.CREATED);	
	}

	@PutMapping("/{id}")
	public ResponseEntity<Void> modifyBoard(@RequestBody @Valid Board newBoard, BindingResult br,@PathVariable("id") int id) {
		Board boardToUpdate=this.findBoard(id).getBody();
		if(br.hasErrors())
			throw new BadRequestException(br.getAllErrors());		
		else if(newBoard.getId()==null || !newBoard.getId().equals(id))
			throw new BadRequestException("Board id is not consistent with resource URL:"+id);
		else{
			BeanUtils.copyProperties(newBoard, boardToUpdate, "id");
			boardService.saveBoard(boardToUpdate);
		}			
		return new ResponseEntity<>(HttpStatus.NO_CONTENT);
	}

	//eventually phase it out so that board advances itself and we don't need the api call
    @PutMapping("/{id}/advance")
	public ResponseEntity<Void> advanceBoard(BindingResult br,@PathVariable("id") int id) {
		Board board=this.findBoard(id).getBody();
        if(board==null)
			throw new ResourceNotFoundException("Board with id "+id+" not found!");
		if(br.hasErrors())
			throw new BadRequestException(br.getAllErrors());		
		else if(board.getId()==null || !board.getId().equals(id))
			throw new BadRequestException("Board id is not consistent with resource URL:"+id);
		else{
			boardService.advanceBoard(id);
		}			
		return new ResponseEntity<>(HttpStatus.NO_CONTENT);
	}

	@PutMapping("/{id}/setTile")
	public ResponseEntity<Void> setTile(BindingResult br,@Valid Tile newTile,@PathVariable("id") int id) {
		Board boardToUpdate=this.findBoard(id).getBody();
        if(boardToUpdate==null)
			throw new ResourceNotFoundException("Board with id "+id+" not found!");
        Board newBoard = boardToUpdate;
        List<Tile> tiles = newBoard.tiles;
		for(Tile t:tiles) if(t.getCoordinate().equals(newTile.getCoordinate())) throw new BadRequestException("There is already a tile in those coordinates");
		tiles.add(newTile);
		if(tiles.size()>21) 
			throw new BadRequestException("The board is full and doesn't have space for more tiles.");
		newBoard.setTiles(tiles);
		if(br.hasErrors())
			throw new BadRequestException(br.getAllErrors());		
		else if(newBoard.getId()==null || !newBoard.getId().equals(id))
			throw new BadRequestException("Board id is not consistent with resource URL:"+id);
		else{
			BeanUtils.copyProperties(newBoard, boardToUpdate, "id");
			boardService.saveBoard(boardToUpdate);
		}			
		return new ResponseEntity<>(HttpStatus.NO_CONTENT);
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteBoard(@PathVariable("id") int id){
		findBoard(id);
		boardService.deleteBoardById(id);
		return new ResponseEntity<>(HttpStatus.NO_CONTENT);
	}

	@PutMapping("/{id}/moveChip")
	public ResponseEntity<Void> moveChip(@PathVariable("id") Integer id, @RequestBody MoveChipDTO dto){
        /*CONSIDER USING IDS IN PETITION INSTEAD OF CONSTRUCTED ITEMS
        Chip chip = chipRepository.findById(chipId).orElseThrow(...);
        Tile startTile = tileRepository.findById(startTileId).orElseThrow(...);
        Tile endTile = tileRepository.findById(endTileId).orElseThrow(...);*/
		try{
			boardService.moveChip(id, dto.getChip(), dto.getStartTile(), dto.getEndTile(), dto.getIsJump());
		}catch(IllegalArgumentException e){
			return new ResponseEntity<>(HttpStatus.NOT_FOUND);
		}
		return new ResponseEntity<>(HttpStatus.NO_CONTENT);
	}
}
