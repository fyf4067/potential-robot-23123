package es.us.dp1.lx_xy_24_25.your_game_name.model.userAchievement;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;


@Service
public class UserAchievementService {

    private final UserAchievementRepository userAchievementRepository;

    @Autowired
    public UserAchievementService(UserAchievementRepository userAchievementRepository) {
        this.userAchievementRepository = userAchievementRepository;
    }

    @Transactional(readOnly = true)
    public List<UserAchievement> findAll() {
        return userAchievementRepository.findAll();
    }

    @Transactional(readOnly = true)
    public List<UserAchievement> findAchievementsCompletedByUser(Integer id) {
        return userAchievementRepository.findAchievementsByUserId(id);
    }
}
