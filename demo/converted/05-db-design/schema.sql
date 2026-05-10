-- PoCではin-memory repositoryを使用する。
-- 後続のDB化時の候補DDL。

CREATE TABLE schedules (
  id VARCHAR(36) PRIMARY KEY,
  title VARCHAR(100) NOT NULL,
  start_at TIMESTAMP NOT NULL,
  end_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP NOT NULL,
  updated_at TIMESTAMP NOT NULL
);

CREATE INDEX idx_schedules_start_at ON schedules(start_at);
