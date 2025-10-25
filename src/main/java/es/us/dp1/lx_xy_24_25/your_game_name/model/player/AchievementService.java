package es.us.dp1.lx_xy_24_25.your_game_name.model.player;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import es.us.dp1.lx_xy_24_25.your_game_name.model.playerMatch.PlayerMatchRepository;
import es.us.dp1.lx_xy_24_25.your_game_name.user.User;
import jakarta.validation.Valid;

@Service
public class AchievementService {
        
    AchievementRepository repo;
    private PlayerMatchRepository playerMatchRepository;

    @Autowired
    public AchievementService(AchievementRepository repo, PlayerMatchRepository playerMatchRepository) {
        this.repo = repo;
        this.playerMatchRepository = playerMatchRepository;
    }

    @Transactional(readOnly = true)    
    List<Achievement> getAchievements(){
        return repo.findAll();
    }
    
    @Transactional(readOnly = true)    
    public Achievement getById(int id){
        Optional<Achievement> result=repo.findById(id);
        return result.isPresent()?result.get():null;
    }

    @Transactional
    public Achievement saveAchievement(@Valid Achievement newAchievement) {
        return repo.save(newAchievement);
    }

    
    @Transactional
    public void deleteAchievementById(int id){
        repo.deleteById(id);
    }

    @Transactional(readOnly = true)
    public Achievement getAchievementByName(String name){
        return repo.findByName(name);
    }

    public boolean isAchievedBy(User player, Achievement achievement) {
    Long playerValue;

    switch (achievement.getMetric()) {
        case WINS -> playerValue = playerMatchRepository.countWinsByUsername(player.getUsername());
        case POINTS -> playerValue = playerMatchRepository.sumScoreByUsername(player.getUsername());
        case MATCHES_PLAYED -> playerValue = playerMatchRepository.countMatchesByUsername(player.getUsername());
        default -> throw new IllegalArgumentException("Metric not found: " + achievement.getMetric());
    }

    return playerValue >= (achievement.getThreshold() != null ? achievement.getThreshold() : 0);
}
}