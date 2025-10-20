package es.us.dp1.lx_xy_24_25.your_game_name.model.match;

import java.util.List;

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
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import es.us.dp1.lx_xy_24_25.your_game_name.exceptions.BadRequestException;
import es.us.dp1.lx_xy_24_25.your_game_name.exceptions.ResourceNotFoundException;
import es.us.dp1.lx_xy_24_25.your_game_name.model.board.Board;
import es.us.dp1.lx_xy_24_25.your_game_name.model.playerMatch.PlayerMatch;
import es.us.dp1.lx_xy_24_25.your_game_name.util.RestPreconditions;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/matches")
@Tag(name = "Matches", description = "The Matches management API")
@SecurityRequirement(name = "bearerAuth")
public class MatchRestController {
    
    private final MatchService matchService;

    @Autowired
    public MatchRestController(MatchService matchService) {
        this.matchService = matchService;
    }
    @GetMapping
    public ResponseEntity<List<Match>> findAll() {
		return new ResponseEntity<>((List<Match>) matchService.getMatch(), HttpStatus.OK);
	}


  @GetMapping("/joinable")
    public ResponseEntity<List<Match>> findAllJoinable() {
		return new ResponseEntity<>(matchService.getMatchJoinable(), HttpStatus.OK);
	}
  @GetMapping("/{id}")
	public ResponseEntity<Match> findMatch(@PathVariable("id") int id){
		Match match=matchService.findMatch(id);
		if(match==null)
			throw new ResourceNotFoundException("Match with id "+id+" not found!");
		return new ResponseEntity<Match>(match, HttpStatus.OK);
	}

      @PostMapping
      public ResponseEntity<Match> createMatch(@RequestBody @Valid Match newMatch, BindingResult br){ 
      Match result=null;
      if(!br.hasErrors())
        result=matchService.newMatch(newMatch);
      else
        throw new BadRequestException(br.getAllErrors());
      return new ResponseEntity<>(result,HttpStatus.CREATED);	
    }
  
    @PutMapping("/status/{id}")
    @ResponseStatus(HttpStatus.OK)
	  public ResponseEntity<Match> updateStatus(@PathVariable("id") Integer id,  @RequestBody @Valid Match match) {
		RestPreconditions.checkNotNull(matchService.findMatch(id), "Match", "ID", id);
		return new ResponseEntity<>(this.matchService.updateStatus(match, id), HttpStatus.OK);
	}

  @PutMapping("/startedAt/{id}")
    @ResponseStatus(HttpStatus.OK)
	  public ResponseEntity<Match> updateStartedAt(@PathVariable("id") Integer id) {
		RestPreconditions.checkNotNull(matchService.findMatch(id), "Match", "ID", id);
		return new ResponseEntity<>(this.matchService.updateStartDate(id), HttpStatus.OK);
	}

  @PutMapping("/finishedAt/{id}")
    @ResponseStatus(HttpStatus.OK)
	  public ResponseEntity<Match> updateFinishedAt(@PathVariable("id") Integer id) {
		RestPreconditions.checkNotNull(matchService.findMatch(id), "Match", "ID", id);
		return new ResponseEntity<>(this.matchService.updateFinishDate(id), HttpStatus.OK);
	}
  @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteMatch(@PathVariable("id") Integer id) {
        findMatch(id);
        matchService.deleteMatch(id);
    }
}