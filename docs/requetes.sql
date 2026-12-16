-- Données initiales (onglet SQL ; ou saisir les mêmes valeurs via Insérer)
INSERT INTO stages (titre,entreprise,ville,domaine,duree,description) VALUES
('Développeur React','Atlas Digital','Rabat','Web','2 mois','Interfaces React'),
('Assistant Data Analyst','DataMaroc','Casablanca','Data','3 mois','Analyse de données'),
('Stagiaire IA','NeuroTech','Marrakech','IA','4 mois','Jeux de données et modèles'),
('Développeur NestJS','CloudSoft','Rabat','Backend','2 mois','API REST'),
('Administrateur réseau','NetPro','Béni Mellal','Réseaux','1 mois','Supervision');
-- Consultations
SELECT * FROM stages;
SELECT * FROM stages WHERE id = 1;
SELECT * FROM stages WHERE ville = 'Rabat';
