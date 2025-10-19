package es.us.dp1.lx_xy_24_25.your_game_name.model.match;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import org.springframework.transaction.annotation.Transactional;

import es.us.dp1.lx_xy_24_25.your_game_name.user.User;
import es.us.dp1.lx_xy_24_25.your_game_name.user.UserRepository;

@Service
public class MatchService {
    private MatchRepository repo;
    private UserRepository userRepo;

    @Autowired
    public MatchService(MatchRepository repo, UserRepository userRepo){
        this.repo=repo;
        this.userRepo=userRepo;
    }

    @Transactional(readOnly = true)
    List<Match> getMatch(){
        return repo.findAll();
    }

    public Match createMatchForUser(Match newMatch, String username) {
        Optional<User> userOpt = userRepo.findByUsername(username);
        
        if(userOpt.isEmpty()){
            throw new IllegalArgumentException("User not found: " + username);
        }
        User player = userOpt.get();

        newMatch.setCreatedAt(LocalDateTime.now());
        newMatch.setStatus("CREATED");     
        List<User> players = List.of(player);
        newMatch.setPlayers(players);
        return repo.save(newMatch);
    }
}
