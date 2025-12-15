#!/bin/sh

# Constants
WEBSITE_DIR="portfolio-website"
SOURCE_DIR="/tmp/${WEBSITE_DIR}"
TARGET_DIR="/efs/html"

# Initial delay for EFS mount
echo "Waiting 20 seconds for EFS mount to be ready..."
sleep 20

echo "\nChecking filesystem info:"
df -h efs/

if ! chmod -R 777 /efs/html; then
    echo "Warning: Failed to set permissions"
fi

getfacl efs/html 2>/dev/null

# Function to attempt copy with retries
copy_with_retries() {
    max_attempts=2
    attempt=1
    
    # Get the env from the env variable TARGET_ENV
    TARGET_ENV=${TARGET_ENV}  # Default to empty if not set
    echo "TARGET_ENV: ${TARGET_ENV}"

    # Append the env to the target directory only if the env is not prod or empty
    if [ "$TARGET_ENV" != "prod" ] && [ -n "$TARGET_ENV" ]; then
        TARGET_DIR="${TARGET_DIR}/${TARGET_ENV}"

    fi
    
    # validate if the target directory exists if not then create it
    # directory is created only when its does not exists
    if [ ! -d "$TARGET_DIR" ]; then
        mkdir -p "$TARGET_DIR" || echo "Failed to create directory $TARGET_DIR" && exit 1
    fi

    while [ $attempt -le $max_attempts ]; do
        echo "\nAttempt $attempt of $max_attempts: Moving files to EFS mount point..."
        
        echo "Target directory structure before copy:"
        ls -la "${TARGET_DIR}" || { echo "Error: Cannot list target directory"; return 1; }

        # Step 1: Move to temporary new directory
        echo "Moving ${WEBSITE_DIR} to temporary location..."
        if mv "${SOURCE_DIR}" "${TARGET_DIR}/${WEBSITE_DIR}-new"; then
            echo "Initial move completed successfully"
            
            # Step 2: Remove old directory if it exists
            if [ -d "${TARGET_DIR}/${WEBSITE_DIR}" ]; then
                echo "Removing existing ${WEBSITE_DIR} directory..."
                if ! rm -rf "${TARGET_DIR}/${WEBSITE_DIR}"; then
                    echo "Error: Failed to remove old directory"
                    return 1
                fi
            fi
            
            # Step 3: Move from temporary to final location
            echo "Moving to final location..."
            if mv "${TARGET_DIR}/${WEBSITE_DIR}-new" "${TARGET_DIR}/${WEBSITE_DIR}"; then
                echo "Deployment successful! Final directory structure:"
                ls -la "${TARGET_DIR}/${WEBSITE_DIR}/"
                return 0
            fi
        fi

        echo "Move failed. Current directory state:"
        ls -la "${TARGET_DIR}" || echo "Cannot list directory state"
        
        if [ $attempt -lt $max_attempts ]; then
            echo "Waiting 10 seconds before retry..."
            sleep 10
        fi
        
        attempt=$((attempt + 1))
    done
    
    echo "Error: Failed to move files after $max_attempts attempts"
    return 1
}

# Execute copy with retries
if ! copy_with_retries; then
    echo "Copy operation failed"
    exit 1
fi

echo "Copy operation completed successfully"
