**Cette application est constitué :**
- Un dockerfile sur chaque service
- 3 réseaux (front-end, back-end et BDD)
- Une segmentation réseaux (le front-end à accès au back-end, le back-end à accès au frontend et à BDD, la BDD a accès au backend)
- Odre de lancement :
  - BDD (1)
  - Backend (2)
  - Front-end (3)
 - Un Healthcheck sur la BDD
 - Un ressource limiter sur la BDD
 - Un service nginx



**Sur le répertoire parent :**

Contruire les images dockers :
- docker-compose build

Déployer les containers :
- docker-compose up


**Pour tester les networks :**

Test du réseau entre le backend et la BDD :
docker exec -it eval-docker-kylian-backend-1 sh -c "nc -zv bdd 5432"

Test du réseau entre le frontend et le backend :
docker exec -it eval-docker-kylian-frontend-1 sh -c "nc -zv backend 3001"

Test entre la BDD et le frontend (DOis) :
docker exec -it eval-docker-kylian-frontend-1 sh -c "nc -zv bdd 5432"









