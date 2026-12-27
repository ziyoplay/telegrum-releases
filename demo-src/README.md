Source of `public/demo`, the clickable example on telegrum.vercel.app. License: GPL-3.0.

It is the client from https://github.com/ziyoplay/telegrum (version 0.7.3) with `src/demo` in place of the Telegram API: sample data, no keys, no network.
To rebuild, copy these files into the client's source and run:

    TELEGRAM_API_ID=1 TELEGRAM_API_HASH=x APP_ENV=production APP_NAME=Telegrum APP_TITLE=Telegrum \
    BASE_URL=https://telegrum.vercel.app/demo/ npx vite build --mode production -c vite.demo.config.ts

Then replace `public/demo` with `dist-demo`.
