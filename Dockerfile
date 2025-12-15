# Copy static resources to EFS
FROM --platform=linux/arm64 alpine:3.21

# Install necessary tools
RUN apk add --no-cache --update \
    acl \
    coreutils \
    rsync && \
    addgroup -g 1001 appgroup && \
    adduser -D -u 1001 -G appgroup appuser && \
    mkdir -p /tmp/portfolio-website && \
    chown -R 1001:1001 /tmp/portfolio-website

# Copy the built files and the copy script
COPY ./out /tmp/portfolio-website

RUN chmod -R 777 /tmp/portfolio-website

COPY devops/sh/copy-to-efs.sh /copy-to-efs.sh


# Make the script executable and set ownership
RUN chmod +x /copy-to-efs.sh && \
    chown 1001:1001 /copy-to-efs.sh 

# Switch to appuser
USER 1001

# Run the copy script
CMD ["/copy-to-efs.sh"]