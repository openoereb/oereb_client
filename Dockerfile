FROM python:3.15-alpine AS base

USER 0

RUN apk update && \
    apk upgrade && \
    apk add \
        bash \
        bash-completion && \
    adduser -h /app -s /bin/bash -G root -D -u 1001 app && \
    chgrp -R 0 /etc/passwd && \
    chmod -R g=u /etc/passwd && \
    chgrp -R 0 /app && \
    chmod -R g=u /app

ENV PATH="/app/.local/bin:${PATH}" \
    LANG="C.UTF-8"

COPY --chown=1001:0 uid_entrypoint.sh /usr/local/bin/

WORKDIR /app

EXPOSE 8080

ENTRYPOINT ["/usr/local/bin/uid_entrypoint.sh"]

CMD ["/bin/bash"]

FROM base AS dev

RUN apk --update add \
        zsh \
        git \
        shadow \
        build-base \
        nodejs \
        npm \
        yq \
        python3-dev \
        libffi-dev \
        openssh && \
    addgroup -g 1000 vscode && \
    adduser -h /home/vscode -s /bin/bash -G vscode -D -u 1000 vscode

ENV DEVELOPMENT=true \
    LOG_LEVEL=debug \
    SHELL=/bin/zsh

USER 1000

CMD ["make", "serve"]

FROM base AS builder

USER 0

RUN apk update && \
    apk upgrade && \
    apk add \
        shadow \
        build-base \
        nodejs \
        npm \
        python3-dev \
        linux-headers

COPY . /app

WORKDIR /app

RUN python3 -m venv .venv && \
    .venv/bin/pip install --upgrade pip && \
    .venv/bin/pip install wheel && \
    .venv/bin/pip install pyyaml && \
    .venv/bin/pip install paste && \
    .venv/bin/pip install uwsgi && \
    .venv/bin/pip install -e . && \
    npm install && \
    ./node_modules/.bin/vite build

USER 1001

FROM base

USER 0

COPY --from=builder --chown=1001:0 /app/.venv /app/.venv
COPY --from=builder --chown=1001:0 /app/oereb_client/*.py /app/oereb_client/
COPY --from=builder --chown=1001:0 /app/oereb_client/templates /app/oereb_client/templates
COPY --from=builder --chown=1001:0 /app/oereb_client/views /app/oereb_client/views
COPY --from=builder --chown=1001:0 /app/oereb_client/static/i18n /app/oereb_client/static/i18n
COPY --from=builder --chown=1001:0 /app/oereb_client/static/images /app/oereb_client/static/images
COPY --from=builder --chown=1001:0 /app/oereb_client/static/build /app/oereb_client/static/build
COPY --from=builder --chown=1001:0 /app/oereb_client.egg-info /app/oereb_client.egg-info
COPY --from=builder --chown=1001:0 /app/app.ini /app/app.ini

USER 1001

CMD ["/app/.venv/bin/uwsgi", "--plugin", "python3", "--http-socket", "0.0.0.0:8080", "--ini-paste-logged", "/app/app.ini"]
