CREATE SCHEMA IF NOT EXISTS prepatlas;
CREATE TABLE IF NOT EXISTS prepatlas.papers (
  id text PRIMARY KEY,
  metadata jsonb NOT NULL CHECK (metadata->>'id'=id)
);
CREATE TABLE IF NOT EXISTS prepatlas.pages (
  paper text REFERENCES prepatlas.papers(id),
  page int CHECK (page > 0),
  body text NOT NULL,
  jpeg bytea,
  PRIMARY KEY (paper, page)
);
CREATE TABLE IF NOT EXISTS prepatlas.questions (
  id text PRIMARY KEY,
  paper text NOT NULL,
  page int NOT NULL,
  chapter text NOT NULL,
  topic text,
  original jsonb NOT NULL CHECK (original->>'id'=id AND original->>'paper'=paper),
  review jsonb,
  FOREIGN KEY (paper,page) REFERENCES prepatlas.pages(paper,page)
);
CREATE INDEX IF NOT EXISTS questions_chapter_topic ON prepatlas.questions(chapter,topic);
