-- One admin user, named admin1 with passwor 4dm1n and authority admin
INSERT INTO authorities(id,authority) VALUES (1,'ADMIN');
INSERT INTO appusers(id,username,password,authority) VALUES (1,'admin1','$2a$10$nMmTWAhPTqXqLDJTag3prumFrAJpsYtroxf0ojesFYq0k4PmcbWUS',1);

-- Ten player users, named player1 with passwor 0wn3r
INSERT INTO authorities(id,authority) VALUES (2,'PLAYER');
INSERT INTO appusers(id,username,password,authority) VALUES (2,'player1','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (3,'player2','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (6,'player3','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (7,'player4','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (8,'player5','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (9,'player6','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (10,'player7','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (11,'player8','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (12,'player9','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (13,'player10','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (14,'RTQ5852','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (19,'mardomlop11','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (15,'BMG7513','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id, username, password,authority) VALUES (20, 'BPS2302', '$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e', 2);
INSERT INTO appusers(id, username, password,authority) VALUES (21, 'emimetalv', '$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e', 2);
INSERT INTO appusers(id, username, password,authority) VALUES (22, 'jack_sparrow', 'rum123', 2);

INSERT INTO achievement(id, name, photo_Url, description, metric, threshold) VALUES
(1, 'Salva telalejana', 'https://static.wikia.nocookie.net/hollowknight/images/7/71/Sherma.png', 'Rescata a Sherma de la telaraña', 'WINS', 1),
(2, 'Maestro del salto', 'https://example.com/jump_master.png', 'Salta sobre 100 enemigos sin tocar el suelo', 'POINTS', 100),
(3, 'Coleccionista de almas', 'https://example.com/soul_collector.png', 'Recolecta 1000 almas en total', 'POINTS', 1000),
(4, 'Explorador valiente', 'https://example.com/brave_explorer.png', 'Descubre todas las áreas secretas', 'MATCHES_PLAYED', 10),
(5, 'Velocidad extrema', 'https://example.com/speed_runner.png', 'Completa un nivel en menos de 2 minutos', 'WINS', 1);



INSERT INTO match (id, name, password, created_at, started_at, finished_at) 
VALUES (1, 'Partida 1', NULL, '2025-10-18T10:00:00', '2025-10-18T10:05:00', NULL);

INSERT INTO match (id, name, password, created_at, started_at, finished_at) 
VALUES (2, 'Partida 2', '1234', '2025-10-18T11:00:00', '2025-10-18T11:10:00', '2025-10-18T12:00:00');

INSERT INTO player_match (id, is_his_turn, is_spectator, position, score, player_id, match_id)
VALUES (1, true, false, 1, 10, 1, 1);

INSERT INTO player_match (id, is_his_turn, is_spectator, position, score, player_id, match_id)
VALUES (2, false, false, 2, 8, 2, 1);

INSERT INTO player_match (id, is_his_turn, is_spectator, position, score, player_id, match_id)
VALUES (3, false, true, 3, 0, 3, 1);

INSERT INTO player_match (id, is_his_turn, is_spectator, position, score, player_id, match_id)
VALUES (4, true, false, 1, 15, 2, 2);

INSERT INTO player_match (id, is_his_turn, is_spectator, position, score, player_id, match_id)
VALUES (5, false, false, 2, 12, 3, 2);

INSERT INTO user_achievement(id, user_id, achievement_id, has_achievement) VALUES
(1, 1, 1, true),
(2, 1, 3, true),
(3, 2, 2, true),
(4, 2, 4, false),
(5, 3, 1, true),
(6, 3, 5, true);