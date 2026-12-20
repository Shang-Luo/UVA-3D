#!/usr/bin/env bash
# Launch in an activated Python environment. No web server or listening socket.
set -euo pipefail
cd "$(dirname "$0")/.."
device=${DEVICE:-cuda}
run_dir=${RUN_DIR:-training/runs/accel}
mode=${1:-}
if [[ -n "$mode" ]]; then shift; fi
case "$mode" in
    smoke)
        exec python -m training.smoke --device "$device" --workers 2 \
            --out "${SMOKE_DIR:-training/runs/smoke-$(date +%Y%m%d-%H%M%S)}" "$@"
        ;;
    train|resume)
        resume=()
        if [[ "$mode" == resume ]]; then
            if [[ ! -f "$run_dir/latest.pt" ]]; then
                echo "找不到 $run_dir/latest.pt，请核对 RUN_DIR" >&2
                exit 1
            fi
            resume=(--resume "$run_dir/latest.pt")
        fi
        exec python -m training.train --curriculum --headless --device "$device" \
            --envs 16 --workers 8 --threads 1 --rollout 128 --seq-len 32 \
            --batch-size 16 --epochs 3 --steps 10240000 --stage-budget 1024000 \
            --eval-every 40960 --eval-episodes 20 --max-steps 600 \
            --out "$run_dir" "${resume[@]}" "$@"
        ;;
    *)
        echo "用法  bash training/run_server.sh {smoke|train|resume} [额外参数]" >&2
        exit 2
        ;;
esac
