package es.us.dp1.lx_xy_24_25.your_game_name.model.userAchievement;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;

@RestController
@RequestMapping("/api/v1/user-achievements")
@SecurityRequirement(name = "bearerAuth")
public class UserAchievementController {

    private final UserAchievementService userAchievementService;

    @Autowired
    public UserAchievementController(UserAchievementService userAchievementService) {
        this.userAchievementService = userAchievementService;
    }

    @GetMapping
    public ResponseEntity<List<UserAchievement>> findAll() {
        List<UserAchievement> allUserAchievements = userAchievementService.findAll();
        return new ResponseEntity<>(allUserAchievements, HttpStatus.OK);
    }

    @GetMapping("/user/{userId}/completed")
    public ResponseEntity<List<UserAchievement>> findAchievementsCompletedByUser(@PathVariable("userId") int id) {
        List<UserAchievement> allUserAchievements = userAchievementService.findAchievementsCompletedByUser(id);
        return new ResponseEntity<>(allUserAchievements, HttpStatus.OK);
    }



}