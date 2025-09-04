# Multi-Language Docker Demo

This project shows how to combine multiple languages/services in one local web project using Docker:

- **Frontend**: Static HTML/JS served by Nginx (http://localhost:8080)
- **Python API**: Flask (http://localhost:5000)
- **Java API**: Servlet on Tomcat (http://localhost:8081)

The frontend calls both backends directly from the browser. CORS is enabled on the APIs.

## Prerequisites
- Docker Desktop installed and running

## How to run
```bash
# From this folder:
docker compose up --build
```
Then open http://localhost:8080 in your browser.

Try the raw endpoints:
- Python: http://localhost:5000/api/square?x=7
- Java:   http://localhost:8081/myapp/hello?name=Tyler

## Stopping
Press Ctrl+C in the terminal, then:
```bash
docker compose down
```

## Project structure
```
.
├─ docker-compose.yml
├─ frontend/
│  ├─ Dockerfile
│  ├─ index.html
│  └─ script.js
├─ python-api/
│  ├─ Dockerfile
│  ├─ app.py
│  └─ requirements.txt
└─ java-api/
   ├─ Dockerfile
   ├─ pom.xml
   └─ src/main/java/com/example/HelloServlet.java
```

## Notes
- Ports used: frontend 8080, Python 5000, Java 8081.
- The Java project is built into a WAR (`myapp.war`) and deployed to Tomcat automatically.
- If you get a port conflict, change the left side of the `ports:` mappings in `docker-compose.yml`.

## Next steps (ideas)
- Add a database container (MySQL/Postgres) and call it from Python/Java.
- Replace the static frontend with React/Vite or Next.js.
- Add more endpoints (e.g., Python does math/ML; Java handles sessions/auth).
```

