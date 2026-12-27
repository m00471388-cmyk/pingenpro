
-- Add config for Pinterest API base URL (sandbox vs production)
INSERT INTO app_config (key, value) 
VALUES ('pinterest_api_sandbox', 'true')
ON CONFLICT (key) DO UPDATE SET value = 'true', updated_at = now();
