package es.us.dp1.lx_xy_24_25.your_game_name.model.userAchievement;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface UserAchievementRepository extends JpaRepository<UserAchievement, Integer> {

    List<UserAchievement> findByUserId(Integer userId);

    List<UserAchievement> findAll();

    @Query("SELECT ua FROM UserAchievement ua WHERE ua.hasAchievement = true AND ua.user.id = :userId")
    List<UserAchievement> findAchievementsByUserId(Integer userId);

}
