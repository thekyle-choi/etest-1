-- Easy Laser 장비 데이터 삽입
INSERT INTO equipment (qr_code, name, model, manual_url, video_url, description) VALUES 
('EASY_LASER_001', 'Easy Laser 정렬 시스템', 'E710', 'https://example.com/easy-laser-manual.pdf', 'https://example.com/easy-laser-video.mp4', 'Easy Laser 정밀 정렬 측정 장비');

-- 노하우 데이터 삽입
INSERT INTO knowhow (equipment_id, title, content, category) VALUES 
((SELECT id FROM equipment WHERE qr_code = 'EASY_LASER_001'), '그래프 측정 노하우', '결과 그래프가 뾰족하게 나올경우 그 부분 양쪽 2개정도 다 찍어서 완만한 그래프가 나오게 한다.', '측정'),
((SELECT id FROM equipment WHERE qr_code = 'EASY_LASER_001'), '각도 조정 팁', '만약 각도가 너무 기울어져 기기 셋팅시 수평을 잡기가 어려울때는 값을 고정하여 나중에 계산할 수 있다.', '설정'),
((SELECT id FROM equipment WHERE qr_code = 'EASY_LASER_001'), '디텍터 사용법', '디텍터는 장대에 끼워서 돌리게되는데 그때 사람이 돌리게 되어서 찍고자하는 방향으로 힘을주어 밀어야 한다.', '조작'),
((SELECT id FROM equipment WHERE qr_code = 'EASY_LASER_001'), '작업 의사소통', 'Shop내 작업 소음으로 인하여, 장대를 돌리는 사람과 디스플레이를 만지는 사람과의 의사 소통이 아주 중요하다고 생각함. 서로 번호를 외치는 경우도 하나의 좋은 방법이지만, 디스플레이를 볼 경우 장대가 정확하게 자리를 잡는지 확인을 하고 버튼을 누른다', '협업'),
((SELECT id FROM equipment WHERE qr_code = 'EASY_LASER_001'), '0점 설정 주의사항', '0점 잡을때, 디텍터를 좌우로 이동하며 양쪽 다이얼을 돌려야 하니 처음부터 무조건 0점으로 맞추는 것은 지양한다.', '설정'),
((SELECT id FROM equipment WHERE qr_code = 'EASY_LASER_001'), '측정면 관리', '측정면(플랜지 표면) 에 이물질로 인해 측정값이 불규칙할 경우가 있을수 있어, 측정 전 클리닝 실시', '유지보수');

-- 고장사례 데이터 삽입
INSERT INTO failure_cases (equipment_id, title, description, solution, severity) VALUES 
((SELECT id FROM equipment WHERE qr_code = 'EASY_LASER_001'), '배터리 부족', '장비 전원이 켜지지 않거나 측정 중 꺼짐', '배터리 충전 또는 교체 필요. 작업 전 배터리 상태 확인 권장', 'low'),
((SELECT id FROM equipment WHERE qr_code = 'EASY_LASER_001'), '버튼 인식 오류', '버튼을 눌러도 반응하지 않음', '버튼 주변 청소 후 재시도. 지속될 경우 A/S 문의', 'medium'),
((SELECT id FROM equipment WHERE qr_code = 'EASY_LASER_001'), '파손으로 인한 고장', '물리적 충격으로 인한 장비 손상', '즉시 사용 중단 후 전문 수리업체 문의. 예방을 위해 보호케이스 사용 권장', 'high');

-- FAQ 데이터 삽입
INSERT INTO faq (equipment_id, question, answer) VALUES 
((SELECT id FROM equipment WHERE qr_code = 'EASY_LASER_001'), 'Easy Laser 장비의 정확도는 어느 정도인가요?', 'Easy Laser E710 모델의 경우 ±0.01mm의 높은 정확도를 제공합니다.'),
((SELECT id FROM equipment WHERE qr_code = 'EASY_LASER_001'), '측정 전 준비사항은 무엇인가요?', '배터리 충전 상태 확인, 측정면 청소, 장비 수평 조정이 필요합니다.'),
((SELECT id FROM equipment WHERE qr_code = 'EASY_LASER_001'), '디텍터가 인식되지 않을 때는 어떻게 해야 하나요?', '디텍터와 레이저 헤드 사이의 거리를 확인하고, 장애물이 없는지 점검해주세요.');
