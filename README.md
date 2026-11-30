# Website

https://waittimes.tannerhartwell.com 

A Next.js web app designed to display wait times for theme parks found in California and Florida.


# Deployment (AWS Amplify Hosting)

The repo includes an `amplify.yml` build spec, so Amplify detects it automatically.

1. In the Amplify console, choose **Create new app** > **GitHub**, then pick this repo and the `main` branch.
2. Amplify detects Next.js (SSR) and uses `amplify.yml` (Node 22, `npm ci`, `npm run build`, artifacts from `.next`).
3. Deploy, then add `waittimes.tannerhartwell.com` under **Hosting** > **Custom domains**.

Amplify Hosting supports Next.js 12 through 15, so `next` is kept on the 15.x line.

# Legacy EC2 Deployment Steps

Tutorial for deployment: https://www.sammeechward.com/deploying-full-stack-js-to-aws-ec2

Installing rsync: https://scicomp.aalto.fi/scicomp/rsynconwindows/

Stop service if needed: "sudo systemctl stop myapp.service". May need to run "rm -rf .next" if running out of space in ram.

Restart service after upload: "npm run build" and then "sudo systemctl restart myapp.service"

Edit caddy proxy server: "sudo vim /etc/caddy/Caddyfile" and then "sudo systemctl restart caddy"
