# Hello Teacher, This project is for the route handler and data fetching from it

> For this exercise I am using Typescript again
> and I have created the types and change your components a bit so that it will work on TS.

### Install Dep

```shell
pnpm i
```

### Database connection

```dotenv
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
```

### Migrate DB

```shell
    pnpm dlx prisma migrate dev
```

### Generate

```shell
    pnpm dlx prisma generate
```

### Db seed

```shell
    pnpm dlx prisma db seed
```

#### NOTE

> Teacher if the seed command does not work please run this command.

#### Fix db seed issue

```shell
pnpm add prisma tsx @types/node --save-dev
```