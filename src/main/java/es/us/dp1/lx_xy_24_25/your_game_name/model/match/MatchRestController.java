package es.us.dp1.lx_xy_24_25.your_game_name.model.match;

import java.util.List;

import javax.naming.Binding;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.security.oauth2.resource.OAuth2ResourceServerProperties.Jwt;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import es.us.dp1.lx_xy_24_25.your_game_name.exceptions.BadRequestException;
import es.us.dp1.lx_xy_24_25.your_game_name.exceptions.UnauthorizedException;
import io.swagger.v3.oas.annotations.parameters.RequestBody;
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
    @PostMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Match> createMatch(
        @RequestBody @Valid Match newMatch,
        BindingResult br,
        @AuthenticationPrincipal String username // <-- sin expression
    ) {
        if (br.hasErrors()) {
            throw new BadRequestException(br.getAllErrors());
        }
        if (username == null) {
            throw new UnauthorizedException("Debe estar autenticado para crear una partida");
        }

        Match created = matchService.createMatchForUser(newMatch, username);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

}