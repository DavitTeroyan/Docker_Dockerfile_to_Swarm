# Homework: Docker (Dockerfile → Swarm)

Docker Hub: https://hub.docker.com/u/davitteroyan

## Task 1 — ARG + ENV
Built `color-app` twice: default (`1.0`) and with `--build-arg BUILD_VERSION=2.0`; ran v2 with `-e COLOR=red`.

**ARG vs ENV:** `ARG` is a build-time variable — it exists only during `docker build`, can be set with `--build-arg`, and is not available in the running container. `ENV` is stored in the image and available at runtime, and can be overridden with `docker run -e`.

![v1](screenshots/task1-v1.png)
![v2](screenshots/task1-v2.png)

## Task 2 — Multi-stage (Go)
| Image | Size |
|---|---|
| `hello-go:single` | 1.27GB |
| `hello-go:multi` | 2.04MB |

The single-stage image contains the whole Go toolchain and OS, though we only need the binary. The multi-stage build compiles in `golang` and copies only the static binary (`CGO_ENABLED=0`) into an empty `scratch` image — ~620× smaller, faster to pull, and more secure (no shell, no extra packages).

![task2](screenshots/task2.png)

## Task 3 — Network
On the user-defined bridge `mynet`, Docker's embedded DNS lets containers reach each other by name, so `wget http://web` works. An alpine container on the default bridge is on a different network with no name resolution, so it fails with `bad address 'web'`.

![task3](screenshots/task3.png)

## Task 4 — Volume
The container's filesystem is deleted with the container, but the named volume `mydata` lives outside it. After deleting `pg1` and starting `pg2` with the same volume, the row was still there. (A bind mount maps a specific host folder instead.)

![task4](screenshots/task4.png)

## Task 5 — Compose
`app` (Node.js visit counter) + `redis`, with a named volume `redis-data`, a custom network `appnet`, `env_file: .env`, and `depends_on`. The app reaches Redis by service name (`redis://redis:6379`).

![task5](screenshots/task5.png)

## Task 6 — Swarm
A service defines the desired state, and Swarm keeps it. `scale` changes replicas, the routing mesh load-balances requests across them (5 different container IDs), a rolling update replaces containers one by one so the app stays up, and `docker stack deploy` runs the Compose file as Swarm services (`build` and `depends_on` are ignored, and networks become overlay).

![3 replicas](screenshots/task6-replicas3.png)
![scale 5](screenshots/task6-scale5.png)
![rolling update](screenshots/task6-rolling.png)
![stack deploy](screenshots/task6-stack.png)

## ⭐ Extras
- Images pushed with version tags: `color-app:1.0`, `color-app:2.0`, `visits-app:1.0`
- Non-root: `USER node` → `docker exec app1 whoami` = `node` (Task 1 screenshot)
- `HEALTHCHECK` → `(healthy)` in `docker ps` (Task 1 and 5 screenshots)
