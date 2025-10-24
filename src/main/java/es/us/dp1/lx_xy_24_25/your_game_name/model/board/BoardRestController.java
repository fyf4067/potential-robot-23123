package es.us.dp1.lx_xy_24_25.your_game_name.model.board;

import java.util.List;

import javax.management.BadAttributeValueExpException;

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
import es.us.dp1.lx_xy_24_25.your_game_name.model.dto.SetTileDTO;
import es.us.dp1.lx_xy_24_25.your_game_name.model.utils.TileType;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/board")
@Tag(name = "Boards", description = "The Board management API")
public class BoardRestController {
    
    private final BoardService boardService;
	private final TileService tileService;
	private final ChipService chipService;
    @Autowired
	public BoardRestController(BoardService service, TileService tileService, ChipService chipService) {
		this.boardService = service;
		this.tileService = tileService;
		this.chipService = chipService;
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

	//TODO create board with list of players for tile capacity and turn management
	@PostMapping
	public ResponseEntity<Board> createBoard(BindingResult br){ 
		Board result=null;
		//provisional capacity until implementation of list of players
		List<Tile> deck = tileService.getInitialDeck(5);
		if(!br.hasErrors())
			result=boardService.newBoard(deck);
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

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteBoard(@PathVariable("id") int id){
		findBoard(id);
		boardService.deleteBoardById(id);
		return new ResponseEntity<>(HttpStatus.NO_CONTENT);
	}

	//CHIP RELATED API CALLS
	@PutMapping("/{id}/moveChip")
	public ResponseEntity<Void> moveChip(@PathVariable("id") Integer id, @RequestBody MoveChipDTO dto){
        /*CONSIDER USING IDS IN PETITION INSTEAD OF CONSTRUCTED ITEMS
        Chip chip = chipRepository.findById(chipId).orElseThrow(...);
        Tile startTile = tileRepository.findById(startTileId).orElseThrow(...);
        Tile endTile = tileRepository.findById(endTileId).orElseThrow(...);*/
		Tile startTile = tileService.getById(dto.getStartTileId());
		Tile endTile = tileService.getById(dto.getEndTileId());
		Chip chip = chipService.getById(dto.getChipId());
		Integer capacity = endTile.getType().equals(TileType.ROCK)? endTile.getCapacity()-1:endTile.getCapacity();
		if(endTile.getChips().size()>=capacity) throw new BadRequestException("The end tile is already full.");
		try{
			boardService.moveChip(id, chip, startTile, endTile, dto.getIsJump());
		}catch(IllegalArgumentException e){
			return new ResponseEntity<>(HttpStatus.NOT_FOUND);
		}
		return new ResponseEntity<>(HttpStatus.NO_CONTENT);
	}

	//TILE RELATED API CALLS
	@PutMapping("/{id}/setTile")
	public ResponseEntity<Void> setTile(@PathVariable("id") Integer id, @RequestBody SetTileDTO dto){
		Tile tileToUpdate=tileService.getById(dto.getTileId());
		Board board = this.findBoard(id).getBody();
		Coordinate coord = new Coordinate(dto.getX(), dto.getY());
		if(tileToUpdate==null || board==null || tileToUpdate.getId()==null)
			throw new BadRequestException("Tile is not consistent with resource URL:"+id + " " + dto.toString());
		else if(board.getTiles().stream().anyMatch(e->e.getCoordinate().equals(coord))){
			throw new BadRequestException("There is already a tile with those coordinates.");
		} else if(board.getTiles().size()>=21){
			throw new BadRequestException("There are no free spaces in the board.");
		} else if(dto.getX()>6||dto.getY()>2||dto.getX()<0||dto.getY()<0){
			throw new BadRequestException("Invalid coordinates: X: "+dto.getX()+", Y: "+dto.getY());
		} else if(!board.getTiles().stream().anyMatch(e->e.getCoordinate().equals(new Coordinate(dto.getX()-1,dto.getY())))){
			throw new BadRequestException("Can't place a tile in a position where there are no tiles behind it");
		} else {
			tileToUpdate.setCoordinate(new Coordinate(dto.getX(), dto.getY()));
			tileToUpdate.setOrientation(dto.getOrientation());
			tileService.saveTile(tileToUpdate);
			board.getTiles().add(tileToUpdate);
			boardService.saveBoard(board);
		}			
		return new ResponseEntity<>(HttpStatus.NO_CONTENT);
	}
}
