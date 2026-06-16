CREATE DATABASE IF NOT EXISTS portal_db;
USE portal_db;

-- ============================================
-- 1. admins — Admin Kullanıcıları
-- ============================================
CREATE TABLE IF NOT EXISTS admins (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at VARCHAR(60) DEFAULT NULL,
  updated_at VARCHAR(60) DEFAULT NULL,
  INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 2. users — Müşteriler (Berber/Kuaför Salonu)
-- ============================================
CREATE TABLE IF NOT EXISTS users (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  tel_no VARCHAR(20),
  slug_code VARCHAR(20),
  url VARCHAR(255),
  is_active TINYINT(1) DEFAULT 1,
  created_at VARCHAR(60) DEFAULT NULL,
  updated_at VARCHAR(60) DEFAULT NULL,
  INDEX idx_slug_code (slug_code),
  INDEX idx_is_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 3. plans — Abonelik Planları
-- ============================================
CREATE TABLE IF NOT EXISTS plans (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  slug VARCHAR(50) NOT NULL UNIQUE,
  description TEXT,
  price_monthly DECIMAL(10,2) NOT NULL,
  price_yearly DECIMAL(10,2) NOT NULL,
  is_active TINYINT(1) DEFAULT 1,
  created_at VARCHAR(60) DEFAULT NULL,
  updated_at VARCHAR(60) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 4. subscriptions — Kullanıcı Abonelikleri
-- ============================================
CREATE TABLE IF NOT EXISTS subscriptions (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT NOT NULL,
  plan_id INT NOT NULL,
  status ENUM('active', 'expired', 'cancelled', 'pending', 'trial', 'paused') DEFAULT 'pending',
  billing_period ENUM('monthly', 'yearly') NOT NULL,
  price_paid DECIMAL(10,2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'TRY',
  started_at VARCHAR(60) NOT NULL,
  expires_at VARCHAR(60) NOT NULL,
  cancelled_at VARCHAR(60) DEFAULT NULL,
  created_at VARCHAR(60) DEFAULT NULL,
  updated_at VARCHAR(60) DEFAULT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (plan_id) REFERENCES plans(id),
  INDEX idx_user_id (user_id),
  INDEX idx_status (status),
  INDEX idx_expires_at (expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 5. payments — Ödemeler
-- ============================================
CREATE TABLE IF NOT EXISTS payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT NOT NULL,
  subscription_id BIGINT,
  amount DECIMAL(10,2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'TRY',
  payment_type ENUM('online', 'cash') NOT NULL,
  payment_status VARCHAR(20) NOT NULL,
  payment_method VARCHAR(50),
  card_last_four VARCHAR(4),
  received_by VARCHAR(100),
  billing_period VARCHAR(10),
  period_start VARCHAR(60) DEFAULT NULL,
  period_end VARCHAR(60) DEFAULT NULL,
  iyzico_conversation_id VARCHAR(255),
  iyzico_transaction_id VARCHAR(255),
  notes TEXT,
  created_at VARCHAR(60) DEFAULT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (subscription_id) REFERENCES subscriptions(id),
  INDEX idx_user_id (user_id),
  INDEX idx_subscription_id (subscription_id),
  INDEX idx_payment_type (payment_type),
  INDEX idx_payment_status (payment_status),
  INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 6. feature_definitions — Özellik Tanımları
-- ============================================
CREATE TABLE IF NOT EXISTS feature_definitions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  feature_key VARCHAR(100) NOT NULL UNIQUE,
  feature_label VARCHAR(255),
  feature_desc TEXT,
  sort_order INT DEFAULT 0,
  created_at VARCHAR(60) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 7. plan_feature_map — Plan Özellik Eşleştirmesi
-- ============================================
CREATE TABLE IF NOT EXISTS plan_feature_map (
  id INT AUTO_INCREMENT PRIMARY KEY,
  plan_id INT NOT NULL,
  feature_id INT NOT NULL,
  is_enabled TINYINT(1) DEFAULT 1,
  FOREIGN KEY (plan_id) REFERENCES plans(id) ON DELETE CASCADE,
  FOREIGN KEY (feature_id) REFERENCES feature_definitions(id) ON DELETE CASCADE,
  UNIQUE KEY unique_plan_feature (plan_id, feature_id),
  INDEX idx_plan_id (plan_id),
  INDEX idx_feature_id (feature_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 8. support_requests — Destek Talepleri
-- ============================================
CREATE TABLE IF NOT EXISTS support_requests (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT NOT NULL,
  title VARCHAR(255) NOT NULL,
  body TEXT NOT NULL,
  request_type ENUM('subscription', 'payment', 'technical', 'other') DEFAULT 'other',
  status ENUM('open', 'in_progress', 'resolved', 'closed') DEFAULT 'open',
  priority ENUM('low', 'medium', 'high') DEFAULT 'medium',
  created_at VARCHAR(60) DEFAULT NULL,
  updated_at VARCHAR(60) DEFAULT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 9. sms_otps — OTP Kayıtları
-- ============================================
CREATE TABLE IF NOT EXISTS sms_otps (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  phone VARCHAR(20) NOT NULL,
  otp_code_hash VARCHAR(64) NOT NULL,
  expires_at VARCHAR(60) NOT NULL,
  is_used BOOLEAN DEFAULT FALSE,
  attempt_count INT DEFAULT 0,
  created_at VARCHAR(60) DEFAULT NULL,
  INDEX idx_phone (phone),
  INDEX idx_expires_at (expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 10. sessions — Kullanıcı Oturumları
-- ============================================
CREATE TABLE IF NOT EXISTS sessions (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT NOT NULL,
  user_type ENUM('admin', 'user') NOT NULL,
  session_token_hash VARCHAR(64) NOT NULL,
  expires_at VARCHAR(60) NOT NULL,
  is_revoked BOOLEAN DEFAULT FALSE,
  created_at VARCHAR(60) DEFAULT NULL,
  INDEX idx_user_id (user_id),
  INDEX idx_session_token (session_token_hash),
  INDEX idx_expires_at (expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;