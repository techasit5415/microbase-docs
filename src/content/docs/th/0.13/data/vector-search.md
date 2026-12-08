---
title: ค้นหา Vector (pgvector)
description: เก็บ embeddings ในฟิลด์ชนิด vector และค้นหาความคล้ายคลึงด้วย pgvector
slug: th/0.13/data/vector-search
---

Microbase จะเปิดใช้งาน extension `pgvector` บน PostgreSQL ให้อัตโนมัติทันทีที่คุณสร้างฟิลด์ชนิด `vector` ใน Collection

## ตัวอย่างการค้นหา Similarity Search

```bash
curl -X POST http://localhost:3000/api/collections/documents/vector-search \
  -H "Content-Type: application/json" \
  -d '{
    "field": "embedding",
    "vector": [0.012, -0.045, 0.089],
    "limit": 10,
    "metric": "cosine"
  }'
```

* บังคับใช้ `list_rule` ของ Collection นั้นอัตโนมัติ
* รองรับ metric: `cosine` (`<=>`), `l2` (`<->`), และ `inner_product` (`<#>`)
* ใช้ร่วมกับ `filter` เพื่อกรองข้อมูลเฉพาะหมวดหมู่ได้
