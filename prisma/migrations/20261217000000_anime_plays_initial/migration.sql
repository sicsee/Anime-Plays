-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "AnimeKind" AS ENUM ('SERIES', 'MOVIE');

-- CreateTable
CREATE TABLE "profiles" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "avatarUrl" TEXT,
    "color" TEXT NOT NULL DEFAULT '#e53935',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "profiles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "anime" (
    "id" TEXT NOT NULL,
    "tmdbId" INTEGER NOT NULL,
    "kind" "AnimeKind" NOT NULL,
    "title" TEXT NOT NULL,
    "originalTitle" TEXT,
    "overview" TEXT,
    "posterPath" TEXT,
    "backdropPath" TEXT,
    "releaseDate" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "anime_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "anime_seasons" (
    "id" TEXT NOT NULL,
    "animeId" TEXT NOT NULL,
    "tmdbId" INTEGER NOT NULL,
    "seasonNumber" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "episodeCount" INTEGER,

    CONSTRAINT "anime_seasons_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "anime_episodes" (
    "id" TEXT NOT NULL,
    "seasonId" TEXT NOT NULL,
    "tmdbId" INTEGER NOT NULL,
    "episodeNumber" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "airDate" TIMESTAMP(3),

    CONSTRAINT "anime_episodes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "anime_ratings" (
    "id" TEXT NOT NULL,
    "animeId" TEXT NOT NULL,
    "profileId" TEXT NOT NULL,
    "rating" DECIMAL(3,1) NOT NULL,
    "review" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "anime_ratings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "episode_progress" (
    "id" TEXT NOT NULL,
    "episodeId" TEXT NOT NULL,
    "profileId" TEXT NOT NULL,
    "watchedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "episode_progress_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "profiles_createdAt_idx" ON "profiles"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "anime_tmdbId_key" ON "anime"("tmdbId");

-- CreateIndex
CREATE INDEX "anime_title_idx" ON "anime"("title");

-- CreateIndex
CREATE INDEX "anime_kind_releaseDate_idx" ON "anime"("kind", "releaseDate");

-- CreateIndex
CREATE UNIQUE INDEX "anime_seasons_animeId_seasonNumber_key" ON "anime_seasons"("animeId", "seasonNumber");

-- CreateIndex
CREATE UNIQUE INDEX "anime_seasons_tmdbId_key" ON "anime_seasons"("tmdbId");

-- CreateIndex
CREATE UNIQUE INDEX "anime_episodes_seasonId_episodeNumber_key" ON "anime_episodes"("seasonId", "episodeNumber");

-- CreateIndex
CREATE UNIQUE INDEX "anime_episodes_tmdbId_key" ON "anime_episodes"("tmdbId");

-- CreateIndex
CREATE INDEX "anime_ratings_profileId_updatedAt_idx" ON "anime_ratings"("profileId", "updatedAt");

-- CreateIndex
CREATE UNIQUE INDEX "anime_ratings_animeId_profileId_key" ON "anime_ratings"("animeId", "profileId");

-- CreateIndex
CREATE INDEX "episode_progress_profileId_watchedAt_idx" ON "episode_progress"("profileId", "watchedAt");

-- CreateIndex
CREATE UNIQUE INDEX "episode_progress_episodeId_profileId_key" ON "episode_progress"("episodeId", "profileId");

-- AddForeignKey
ALTER TABLE "anime_seasons" ADD CONSTRAINT "anime_seasons_animeId_fkey" FOREIGN KEY ("animeId") REFERENCES "anime"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "anime_episodes" ADD CONSTRAINT "anime_episodes_seasonId_fkey" FOREIGN KEY ("seasonId") REFERENCES "anime_seasons"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "anime_ratings" ADD CONSTRAINT "anime_ratings_animeId_fkey" FOREIGN KEY ("animeId") REFERENCES "anime"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "anime_ratings" ADD CONSTRAINT "anime_ratings_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "episode_progress" ADD CONSTRAINT "episode_progress_episodeId_fkey" FOREIGN KEY ("episodeId") REFERENCES "anime_episodes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "episode_progress" ADD CONSTRAINT "episode_progress_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

