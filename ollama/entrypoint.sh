#!/bin/sh

# Start Ollama server in the background
ollama serve &

# Wait until server is ready using wget instead of curl
echo "Waiting for Ollama to start..."
until wget -qO- http://localhost:11434/api/tags >/dev/null 2>&1; do
  sleep 1
done

echo "Ollama is ready. Pulling model..."

# Pull the model
ollama pull phi3:mini

echo "Model pulled successfully."

# Keep container alive by waiting for background services
wait -n
