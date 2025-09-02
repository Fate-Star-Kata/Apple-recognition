# 智能病虫害识别系统 API 文档

## 目录

1. [认证接口](#1-认证接口)
2. [病虫害信息接口](#2-病虫害信息接口)
3. [YOLO目标检测接口](#3-yolo目标检测接口)
4. [图像识别接口](#4-图像识别接口)
5. [WebSocket接口](#5-websocket接口)
6. [管理员接口](#6-管理员接口)
7. [系统监控接口](#7-系统监控接口)
8. [AI助手接口](#8-ai助手接口)
9. [通用说明](#9-通用说明)

---

## 1. 认证接口

### 1.1 用户登录
**接口地址：** `POST /hzadmin/auth/login/`

**请求体：**
```json
{
    "username": "admin",
    "password": "password123"
}
```

**返回格式：**
```json
{
    "code": 200,
    "message": "登录成功",
    "data": {
        "token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
        "user": {
            "id": 1,
            "username": "admin",
            "email": "admin@example.com",
            "is_staff": true
        }
    }
}
```

### 1.2 用户注册
**接口地址：** `POST /hzadmin/auth/register/`

**请求体：**
```json
{
    "username": "newuser",
    "email": "newuser@example.com",
    "password": "password123",
    "password_confirm": "password123"
}
```

**返回格式：**
```json
{
    "code": 200,
    "message": "注册成功",
    "data": {
        "user_id": 2,
        "username": "newuser"
    }
}
```

### 1.3 用户登出
**接口地址：** `POST /hzadmin/auth/logout/`

**请求头：** `Authorization: Bearer <token>`

**返回格式：**
```json
{
    "code": 200,
    "message": "登出成功",
    "data": null
}
```

### 1.4 获取用户信息
**接口地址：** `GET /hzadmin/auth/user/`

**请求头：** `Authorization: Bearer <token>`

**返回格式：**
```json
{
    "code": 200,
    "message": "获取成功",
    "data": {
        "id": 1,
        "username": "admin",
        "email": "admin@example.com",
        "is_staff": true,
        "date_joined": "2024-01-01T00:00:00Z"
    }
}
```

---

## 2. 病虫害信息接口

### 2.1 病虫害分类列表
**接口地址：** `GET /information/categories/`

**查询参数：**
- `search`: 搜索关键词（可选）

**返回格式：**
```json
{
    "count": 10,
    "next": null,
    "previous": null,
    "results": [
        {
            "id": 1,
            "name": "真菌病害",
            "code": "fungal",
            "description": "由真菌引起的植物病害",
            "disease_count": 25
        }
    ]
}
```

### 2.2 创建病虫害分类
**接口地址：** `POST /information/categories/`

**请求体：**
```json
{
    "name": "真菌病害",
    "code": "fungal",
    "description": "由真菌引起的植物病害"
}
```

**返回格式：**
```json
{
    "id": 1,
    "name": "真菌病害",
    "code": "fungal",
    "description": "由真菌引起的植物病害",
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
}
```

### 2.3 病虫害分类详情
**接口地址：** `GET /information/categories/{category_id}/`

**返回格式：**
```json
{
    "id": 1,
    "name": "真菌病害",
    "code": "fungal",
    "description": "由真菌引起的植物病害",
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
}
```

### 2.4 更新病虫害分类
**接口地址：** `PUT /information/categories/{category_id}/` 或 `PATCH /information/categories/{category_id}/`

**请求体：**
```json
{
    "name": "真菌病害（更新）",
    "description": "由真菌引起的植物病害（更新描述）"
}
```

**返回格式：**
```json
{
    "id": 1,
    "name": "真菌病害（更新）",
    "code": "fungal",
    "description": "由真菌引起的植物病害（更新描述）",
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T12:00:00Z"
}
```

### 2.5 删除病虫害分类
**接口地址：** `DELETE /information/categories/{category_id}/`

**返回格式：**
```json
{
    "message": "删除成功"
}
```

### 2.6 病虫害信息列表
**接口地址：** `GET /information/diseases/`

**查询参数：**
- `category`: 分类代码（可选）
- `severity`: 严重程度（可选）
- `search`: 搜索关键词（可选）
- `ordering`: 排序字段（可选）
- `page`: 页码（可选）
- `page_size`: 每页数量（可选）

**返回格式：**
```json
{
    "count": 100,
    "next": "http://example.com/information/diseases/?page=2",
    "previous": null,
    "results": [
        {
            "id": 1,
            "name": "稻瘟病",
            "category": {
                "id": 1,
                "name": "真菌病害",
                "code": "fungal"
            },
            "severity_level": "high",
            "affected_crops": "水稻",
            "symptoms": "叶片出现椭圆形病斑",
            "image_url": "http://example.com/media/diseases/rice_blast.jpg",
            "created_at": "2024-01-01T00:00:00Z"
        }
    ]
}
```

### 2.7 创建病虫害信息
**接口地址：** `POST /information/diseases/`

**请求体：** `multipart/form-data`
```
name: 稻瘟病
category: 1
image: <图像文件>（可选）
description: 稻瘟病是由稻瘟病菌引起的真菌病害
symptoms: 叶片出现椭圆形病斑，边缘褐色，中央灰白色
affected_crops: 水稻
treatment: 喷施三环唑等杀菌剂
prevention: 选用抗病品种，合理施肥
season: 夏季高温高湿期
severity_level: 3
is_active: true
```

**返回格式：**
```json
{
    "id": 1,
    "name": "稻瘟病",
    "category": 1,
    "category_name": "真菌病害",
    "image": "http://example.com/media/diseases/rice_blast.jpg",
    "description": "稻瘟病是由稻瘟病菌引起的真菌病害",
    "symptoms": "叶片出现椭圆形病斑，边缘褐色，中央灰白色",
    "affected_crops": "水稻",
    "treatment": "喷施三环唑等杀菌剂",
    "prevention": "选用抗病品种，合理施肥",
    "season": "夏季高温高湿期",
    "severity_level": 3,
    "severity_level_display": "严重",
    "is_active": true,
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
}
```

### 2.8 病虫害信息详情
**接口地址：** `GET /information/diseases/{disease_id}/`

**返回格式：**
```json
{
    "id": 1,
    "name": "稻瘟病",
    "category": {
        "id": 1,
        "name": "真菌病害",
        "code": "fungal"
    },
    "severity_level": "high",
    "affected_crops": "水稻",
    "symptoms": "叶片出现椭圆形病斑，边缘褐色，中央灰白色",
    "causes": "由稻瘟病菌感染引起",
    "prevention": "选用抗病品种，合理施肥",
    "treatment": "喷施三环唑等杀菌剂",
    "image_url": "http://example.com/media/diseases/rice_blast.jpg",
    "is_active": true,
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
}
```

### 2.9 更新病虫害信息
**接口地址：** `PUT /information/diseases/{disease_id}/` 或 `PATCH /information/diseases/{disease_id}/`

**请求体：** `multipart/form-data`
```
name: 稻瘟病（更新）
description: 稻瘟病是由稻瘟病菌引起的真菌病害（更新描述）
symptoms: 叶片出现椭圆形病斑，边缘褐色，中央灰白色（更新症状）
treatment: 喷施三环唑等杀菌剂（更新治疗方法）
prevention: 选用抗病品种，合理施肥（更新预防措施）
severity_level: 2
```

**返回格式：**
```json
{
    "id": 1,
    "name": "稻瘟病（更新）",
    "category": 1,
    "category_name": "真菌病害",
    "image": "http://example.com/media/diseases/rice_blast.jpg",
    "description": "稻瘟病是由稻瘟病菌引起的真菌病害（更新描述）",
    "symptoms": "叶片出现椭圆形病斑，边缘褐色，中央灰白色（更新症状）",
    "affected_crops": "水稻",
    "treatment": "喷施三环唑等杀菌剂（更新治疗方法）",
    "prevention": "选用抗病品种，合理施肥（更新预防措施）",
    "season": "夏季高温高湿期",
    "severity_level": 2,
    "severity_level_display": "中等",
    "is_active": true,
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T12:00:00Z"
}
```

### 2.10 删除病虫害信息
**接口地址：** `DELETE /information/diseases/{disease_id}/`

**返回格式：**
```json
{
    "message": "删除成功"
}
```

### 2.11 识别历史列表
**接口地址：** `GET /information/history/`

**查询参数：**
- `start_date`: 开始日期（可选）
- `end_date`: 结束日期（可选）
- `disease_name`: 病害名称（可选）
- `min_confidence`: 最小置信度（可选）
- `search`: 搜索关键词（可选）
- `ordering`: 排序字段（可选）
- `page`: 页码（可选）
- `page_size`: 每页数量（可选）

**返回格式：**
```json
{
    "count": 500,
    "next": "http://example.com/information/history/?page=2",
    "previous": null,
    "results": [
        {
            "id": 1,
            "disease": {
                "id": 1,
                "name": "稻瘟病",
                "category": "真菌病害"
            },
            "confidence": 0.95,
            "image_url": "http://example.com/media/recognition/image1.jpg",
            "recognition_time": "2024-01-01T10:30:00Z",
            "user_feedback": "correct"
        }
    ]
}
```

### 2.12 创建识别历史
**接口地址：** `POST /information/history/`

**请求体：** `multipart/form-data`
```
user: 1（可选，用户ID）
image: <图像文件>
disease: 1（可选，病虫害ID）
confidence: 0.95
ip_address: 192.168.1.100（可选）
user_agent: Mozilla/5.0...（可选）
is_correct: true（可选）
feedback: 识别结果正确（可选）
```

**返回格式：**
```json
{
    "id": 1,
    "user": 1,
    "username": "admin",
    "image": "http://example.com/media/recognition/image1.jpg",
    "disease": 1,
    "disease_name": "稻瘟病",
    "disease_category": "真菌病害",
    "confidence": 0.95,
    "recognition_time": "2024-01-01T10:30:00Z",
    "ip_address": "192.168.1.100",
    "user_agent": "Mozilla/5.0...",
    "is_correct": true,
    "feedback": "识别结果正确"
}
```

### 2.13 识别历史详情
**接口地址：** `GET /information/history/{history_id}/`

**返回格式：**
```json
{
    "id": 1,
    "user": 1,
    "username": "admin",
    "image": "http://example.com/media/recognition/image1.jpg",
    "disease": 1,
    "disease_name": "稻瘟病",
    "disease_category": "真菌病害",
    "confidence": 0.95,
    "recognition_time": "2024-01-01T10:30:00Z",
    "ip_address": "192.168.1.100",
    "user_agent": "Mozilla/5.0...",
    "is_correct": true,
    "feedback": "识别结果正确"
}
```

### 2.14 更新识别历史
**接口地址：** `PUT /information/history/{history_id}/` 或 `PATCH /information/history/{history_id}/`

**请求体：**
```json
{
    "is_correct": false,
    "feedback": "识别结果不正确，应该是纹枯病"
}
```

**返回格式：**
```json
{
    "id": 1,
    "user": 1,
    "username": "admin",
    "image": "http://example.com/media/recognition/image1.jpg",
    "disease": 1,
    "disease_name": "稻瘟病",
    "disease_category": "真菌病害",
    "confidence": 0.95,
    "recognition_time": "2024-01-01T10:30:00Z",
    "ip_address": "192.168.1.100",
    "user_agent": "Mozilla/5.0...",
    "is_correct": false,
    "feedback": "识别结果不正确，应该是纹枯病"
}
```

### 2.15 删除识别历史
**接口地址：** `DELETE /information/history/{history_id}/`

**返回格式：**
```json
{
    "message": "删除成功"
}
```

### 2.16 系统统计信息
**接口地址：** `GET /information/system-stats/`

**返回格式：**
```json
{
    "code": 200,
    "message": "获取成功",
    "data": {
        "total_samples": 50000,
        "accuracy_rate": 95.8,
        "disease_types": 120,
        "total_recognitions": 10000,
        "last_updated": "2024-01-01T00:00:00Z"
    }
}
```

### 2.17 图像识别
**接口地址：** `POST /information/recognize/`

**请求体：** `multipart/form-data`
```
image: <图像文件>
confidence_threshold: 0.5（可选）
```

**返回格式：**
```json
{
    "code": 200,
    "message": "识别成功",
    "data": {
        "recognition_id": "uuid-string",
        "results": [
            {
                "disease_id": 1,
                "disease_name": "稻瘟病",
                "confidence": 0.95,
                "category": "真菌病害",
                "bounding_box": {
                    "x": 100,
                    "y": 100,
                    "width": 200,
                    "height": 150
                }
            }
        ],
        "processing_time": 1.2,
        "image_url": "http://example.com/media/recognition/result.jpg"
    }
}
```

### 2.18 最近识别记录
**接口地址：** `GET /information/recent/`

**查询参数：**
- `limit`: 返回数量限制（可选，默认10）

**返回格式：**
```json
{
    "code": 200,
    "message": "获取成功",
    "data": [
        {
            "id": 1,
            "disease_name": "稻瘟病",
            "confidence": 0.95,
            "image_url": "http://example.com/media/recognition/image1.jpg",
            "recognition_time": "2024-01-01T10:30:00Z"
        }
    ]
}
```

### 2.19 保存识别结果
**接口地址：** `POST /information/save-result/`

**请求体：**
```json
{
    "recognition_id": "uuid-string",
    "disease_id": 1,
    "confidence": 0.95,
    "user_feedback": "correct",
    "notes": "用户备注"
}
```

**返回格式：**
```json
{
    "code": 200,
    "message": "保存成功",
    "data": {
        "history_id": 1,
        "saved_at": "2024-01-01T10:30:00Z"
    }
}
```

### 2.20 错误报告
**接口地址：** `POST /information/report-error/`

**请求体：**
```json
{
    "recognition_id": "uuid-string",
    "error_type": "wrong_prediction",
    "description": "识别结果不准确",
    "correct_disease_id": 2,
    "user_email": "user@example.com"
}
```

**返回格式：**
```json
{
    "code": 200,
    "message": "报告提交成功",
    "data": {
        "report_id": 1,
        "submitted_at": "2024-01-01T10:30:00Z"
    }
}
```

---

## 3. YOLO目标检测接口

### 3.1 图像检测
**接口地址：** `POST /yolo/client/detect-image/`

**请求体：** `multipart/form-data`
```
image: <图像文件>
confidence: 0.5（可选，置信度阈值）
```

**返回格式：**
```json
{
    "code": 200,
    "message": "检测成功",
    "data": {
        "detection_id": "uuid-string",
        "detections": [
            {
                "class_name": "稻瘟病",
                "class_name_zh": "稻瘟病",
                "confidence": 0.95,
                "bbox": {
                    "x": 100,
                    "y": 100,
                    "width": 200,
                    "height": 150
                }
            }
        ],
        "detection_count": 1,
        "processing_time": 1.5,
        "result_image_url": "http://example.com/media/yolo/result.jpg"
    }
}
```

### 3.2 视频检测
**接口地址：** `POST /yolo/client/detect-video/`

**请求体：** `multipart/form-data`
```
video: <视频文件>
confidence: 0.5（可选，置信度阈值）
frame_interval: 30（可选，帧间隔）
```

**返回格式：**
```json
{
    "code": 200,
    "message": "检测成功",
    "data": {
        "detection_id": "uuid-string",
        "total_frames": 300,
        "processed_frames": 10,
        "total_detections": 25,
        "frame_results": [
            {
                "frame_number": 30,
                "timestamp": 1.0,
                "detections": [
                    {
                        "class_name": "稻瘟病",
                        "confidence": 0.95,
                        "bbox": {
                            "x": 100,
                            "y": 100,
                            "width": 200,
                            "height": 150
                        }
                    }
                ]
            }
        ],
        "processing_time": 25.5,
        "result_video_url": "http://example.com/media/yolo/result.mp4"
    }
}
```

### 3.3 数据集结构
**接口地址：** `GET /yolo/client/dataset-structure/`

**查询参数：**
- `page`: 页码（可选）
- `page_size`: 每页数量（可选）
- `class_filter`: 类别筛选（可选）
- `dataset_type`: 数据集类型（可选，train/valid/test）

**返回格式：**
```json
{
    "code": 200,
    "message": "获取成功",
    "data": {
        "dataset_info": {
            "total_classes": 10,
            "train_images": 3500,
            "valid_images": 1000,
            "test_images": 500,
            "total_annotations": 15000
        },
        "class_distribution": {
            "稻瘟病": 1500,
            "纹枯病": 1200
        },
        "sample_images": [
            {
                "image_path": "train/images/image1.jpg",
                "annotation_path": "train/labels/image1.txt",
                "class_names": ["稻瘟病"],
                "bbox_count": 3,
                "preview_url": "http://example.com/media/yolo/preview1.jpg"
            }
        ]
    }
}
```

### 3.4 模型选择
**接口地址：** `GET/POST /yolo/client/models/`

**GET返回格式：**
```json
{
    "code": 200,
    "message": "获取成功",
    "data": {
        "current_model": {
            "id": 1,
            "name": "草莓病虫害-YOLOv12",
            "version": "v12",
            "is_active": true
        },
        "available_models": [
            {
                "id": 1,
                "name": "草莓病虫害-YOLOv12",
                "version": "v12",
                "accuracy": 92.5,
                "file_size": "280MB",
                "is_active": true,
                "created_at": "2024-01-01T00:00:00Z"
            }
        ]
    }
}
```

**POST请求体：**
```json
{
    "model_id": 1
}
```

**POST返回格式：**
```json
{
    "code": 200,
    "message": "模型激活成功",
    "data": {
        "model_id": 1,
        "model_name": "草莓病虫害-YOLOv12",
        "load_time": 5.2
    }
}
```

### 3.5 类别名称
**接口地址：** `GET /yolo/client/class-names/`

**返回格式：**
```json
{
    "code": 200,
    "message": "获取成功",
    "data": {
        "class_names": {
            "0": "稻瘟病",
            "1": "纹枯病",
            "2": "白叶枯病"
        },
        "class_names_zh": {
            "0": "稻瘟病",
            "1": "纹枯病",
            "2": "白叶枯病"
        },
        "class_count": 3
    }
}
```

### 3.6 检测历史
**接口地址：** `GET /yolo/client/history/`

**查询参数：**
- `detection_type`: 检测类型（可选，image/video/camera）
- `start_date`: 开始日期（可选）
- `end_date`: 结束日期（可选）
- `page`: 页码（可选）
- `page_size`: 每页数量（可选）

**返回格式：**
```json
{
    "code": 200,
    "message": "获取成功",
    "data": {
        "total": 100,
        "page": 1,
        "page_size": 10,
        "history": [
            {
                "id": 1,
                "detection_type": "image",
                "file_name": "test_image.jpg",
                "detection_count": 3,
                "confidence_avg": 0.85,
                "processing_time": 1.5,
                "created_at": "2024-01-01T10:30:00Z",
                "result_url": "http://example.com/media/yolo/result1.jpg"
            }
        ]
    }
}
```

### 3.7 检测详情
**接口地址：** `GET /yolo/client/history/{record_id}/`

**返回格式：**
```json
{
    "code": 200,
    "message": "获取成功",
    "data": {
        "id": 1,
        "detection_type": "image",
        "file_name": "test_image.jpg",
        "original_file_url": "http://example.com/media/uploads/test_image.jpg",
        "result_file_url": "http://example.com/media/yolo/result1.jpg",
        "detection_count": 3,
        "confidence_avg": 0.85,
        "processing_time": 1.5,
        "model_used": "草莓病虫害-YOLOv12",
        "created_at": "2024-01-01T10:30:00Z",
        "detections": [
            {
                "class_name": "稻瘟病",
                "confidence": 0.95,
                "bbox": {
                    "x": 100,
                    "y": 100,
                    "width": 200,
                    "height": 150
                }
            }
        ]
    }
}
```

---

## 4. 图像识别接口

### 4.1 图像识别
**接口地址：** `POST /image-recognition/client/recognize-image/`

**请求体：** `multipart/form-data`
```
image: <图像文件>
confidence_threshold: 0.5（可选）
```

**返回格式：**
```json
{
    "code": 200,
    "message": "识别成功",
    "data": {
        "recognition_id": "uuid-string",
        "predictions": [
            {
                "class_name": "稻瘟病",
                "class_name_zh": "稻瘟病",
                "confidence": 0.95,
                "class_index": 0
            }
        ],
        "processing_time": 1.2,
        "model_info": {
            "model_name": "ResNet18",
            "model_version": "v1.0"
        },
        "result_image_url": "http://example.com/media/recognition/result.jpg"
    }
}
```

### 4.2 视频识别
**接口地址：** `POST /image-recognition/client/recognize-video/`

**请求体：** `multipart/form-data`
```
video: <视频文件>
confidence_threshold: 0.5（可选）
frame_interval: 30（可选，帧间隔）
```

**返回格式：**
```json
{
    "code": 200,
    "message": "识别成功",
    "data": {
        "recognition_id": "uuid-string",
        "total_frames": 300,
        "processed_frames": 10,
        "frame_results": [
            {
                "frame_number": 30,
                "timestamp": 1.0,
                "predictions": [
                    {
                        "class_name": "稻瘟病",
                        "confidence": 0.95
                    }
                ]
            }
        ],
        "processing_time": 15.5,
        "result_video_url": "http://example.com/media/recognition/result.mp4"
    }
}
```

### 4.3 数据集结构
**接口地址：** `GET /image-recognition/client/dataset-structure/`

**查询参数：**
- `page`: 页码（可选）
- `page_size`: 每页数量（可选）
- `class_filter`: 类别筛选（可选）

**返回格式：**
```json
{
    "code": 200,
    "message": "获取成功",
    "data": {
        "dataset_info": {
            "total_classes": 10,
            "total_images": 5000,
            "train_images": 3500,
            "valid_images": 1000,
            "test_images": 500
        },
        "class_distribution": {
            "稻瘟病": 500,
            "纹枯病": 450
        },
        "sample_images": [
            {
                "class_name": "稻瘟病",
                "image_url": "http://example.com/media/dataset/sample1.jpg",
                "image_count": 500
            }
        ]
    }
}
```

### 4.4 模型选择
**接口地址：** `GET/POST /image-recognition/client/models/`

**GET返回格式：**
```json
{
    "code": 200,
    "message": "获取成功",
    "data": {
        "current_model": {
            "id": 1,
            "name": "ResNet18模型",
            "model_type": "ResNet18",
            "is_active": true
        },
        "available_models": [
            {
                "id": 1,
                "name": "ResNet18模型",
                "model_type": "ResNet18",
                "accuracy": 95.5,
                "file_size": "45.2MB",
                "is_active": true
            }
        ]
    }
}
```

**POST请求体：**
```json
{
    "model_id": 1
}
```

**POST返回格式：**
```json
{
    "code": 200,
    "message": "模型切换成功",
    "data": {
        "model_id": 1,
        "model_name": "ResNet18模型",
        "load_time": 2.5
    }
}
```

### 4.5 类别名称
**接口地址：** `GET /image-recognition/client/class-names/`

**返回格式：**
```json
{
    "code": 200,
    "message": "获取成功",
    "data": {
        "class_names": {
            "0": "稻瘟病",
            "1": "纹枯病",
            "2": "白叶枯病"
        },
        "class_count": 3
    }
}
```

### 4.6 模型对比
**接口地址：** `POST /image-recognition/client/compare-models/`

**请求体：** `multipart/form-data`
```
image: <图像文件>（图像对比）
video: <视频文件>（视频对比）
model_ids: [1, 2]（要对比的模型ID列表）
```

**返回格式：**
```json
{
    "code": 200,
    "message": "对比完成",
    "data": {
        "comparison_id": "uuid-string",
        "model_results": [
            {
                "model_id": 1,
                "model_name": "ResNet18模型",
                "predictions": [
                    {
                        "class_name": "稻瘟病",
                        "confidence": 0.95
                    }
                ],
                "processing_time": 1.2
            }
        ],
        "best_model": {
            "model_id": 1,
            "reason": "最高置信度"
        }
    }
}
```

### 4.7 获取训练脚本
**接口地址：** `GET /image-recognition/client/training-script/`

**返回格式：**
```json
{
    "code": 200,
    "message": "获取成功",
    "data": {
        "script_content": "# 训练脚本内容\nimport torch\n...",
        "script_name": "train_model.py",
        "requirements": [
            "torch>=1.9.0",
            "torchvision>=0.10.0"
        ]
    }
}
```

---

## 5. WebSocket接口

### 5.1 摄像头实时检测接口
**连接地址：** `ws://0.0.0.0:8765`

**处理函数：** `handle_camera_stream`

**支持的消息类型：**

#### 5.1.1 配置消息
**发送消息：**
```json
{
    "type": "config",
    "save_history": true,
    "confidence_threshold": 0.5
}
```

#### 5.1.2 视频帧消息
**发送消息：**
```json
{
    "type": "frame",
    "image": "base64编码的图像数据"
}
```

#### 5.1.3 停止消息
**发送消息：**
```json
{
    "type": "stop"
}
```

**返回的消息类型：**

#### 5.1.4 连接确认消息
**接收消息：**
```json
{
    "type": "connection",
    "message": "WebSocket连接已建立，等待配置信息..."
}
```

#### 5.1.5 检测结果消息
**接收消息：**
```json
{
    "type": "detection",
    "detections": [
        {
            "class_name": "健康的草莓",
            "class_name_zh": "健康的草莓",
            "confidence": 0.95,
            "bbox": {
                "x1": 100,
                "y1": 100,
                "x2": 300,
                "y2": 250
            }
        }
    ],
    "detection_count": 1,
    "processing_time": 0.15,
    "result_image": "base64编码的结果图像（带检测框）"
}
```

#### 5.1.6 错误消息
**接收消息：**
```json
{
    "type": "error",
    "message": "错误描述信息"
}
```

#### 5.1.7 历史记录消息
**接收消息：**
```json
{
    "type": "history",
    "message": "检测历史已保存",
    "history_id": 123
}
```

### 5.2 视频处理接口
**连接地址：** `ws://0.0.0.0:8766`

**处理函数：** `handle_video_stream`

**支持的消息类型：**

#### 5.2.1 视频上传消息
**发送消息：**
```json
{
    "type": "video_upload",
    "video_data": "base64编码的视频数据",
    "filename": "test_video.mp4"
}
```

#### 5.2.2 视频处理消息
**发送消息：**
```json
{
    "type": "process_video",
    "confidence_threshold": 0.5,
    "frame_interval": 30
}
```

**返回的消息类型：**

#### 5.2.3 视频接收确认
**接收消息：**
```json
{
    "type": "video_received",
    "message": "视频上传成功",
    "video_path": "/path/to/video.mp4"
}
```

#### 5.2.4 处理开始消息
**接收消息：**
```json
{
    "type": "processing_started",
    "message": "开始处理视频",
    "total_frames": 300
}
```

#### 5.2.5 帧处理结果
**接收消息：**
```json
{
    "type": "frame_processed",
    "frame_number": 30,
    "detections": [
        {
            "class_name": "草莓叶枯病",
            "confidence": 0.88,
            "bbox": {
                "x1": 150,
                "y1": 200,
                "x2": 350,
                "y2": 400
            }
        }
    ],
    "detection_count": 1
}
```

#### 5.2.6 处理完成消息
**接收消息：**
```json
{
    "type": "processing_complete",
    "message": "视频处理完成",
    "total_detections": 45,
    "processing_time": 25.6,
    "result_video_path": "/path/to/result_video.mp4"
}
```

### 5.3 草莓病虫害检测模型

**支持的检测类别（10种）：**
1. 健康的草莓 (healthy_strawberry)
2. 草莓叶枯病 (strawberry_leaf_blight)
3. 草莓角斑病 (strawberry_angular_leaf_spot)
4. 草莓花象甲 (strawberry_flower_weevil)
5. 草莓红蜘蛛 (strawberry_red_spider_mite)
6. 草莓蚜虫 (strawberry_aphid)
7. 草莓灰霉病 (strawberry_gray_mold)
8. 草莓白粉病 (strawberry_powdery_mildew)
9. 草莓根腐病 (strawberry_root_rot)
10. 草莓炭疽病 (strawberry_anthracnose)

### 5.4 技术特点

- **异步处理**：使用 asyncio 实现高并发处理
- **模型缓存**：智能缓存机制，避免重复加载模型
- **实时渲染**：检测结果实时绘制到图像上
- **历史记录**：可选择保存检测历史到数据库
- **配置灵活**：支持动态调整置信度阈值
- **错误处理**：完善的异常处理和错误反馈机制

### 5.5 使用示例

#### JavaScript客户端示例：
```javascript
// 连接摄像头检测WebSocket
const ws = new WebSocket('ws://localhost:8765');

ws.onopen = function() {
    // 发送配置
    ws.send(JSON.stringify({
        type: 'config',
        save_history: true,
        confidence_threshold: 0.6
    }));
};

ws.onmessage = function(event) {
    const data = JSON.parse(event.data);
    
    if (data.type === 'detection') {
        console.log('检测到', data.detection_count, '个对象');
        // 处理检测结果
    }
};

// 发送视频帧
function sendFrame(imageData) {
    ws.send(JSON.stringify({
        type: 'frame',
        image: imageData  // base64编码的图像
    }));
}
```

---

## 6. 管理员接口

### 6.1 用户管理

#### 6.1.1 获取用户列表
**接口地址：** `GET /hzadmin/admin/user/users/`

**请求头：** `Authorization: Bearer <token>`

**查询参数：**
- `search`: 搜索关键词（可选）
- `is_active`: 是否激活（可选）
- `is_staff`: 是否管理员（可选）
- `page`: 页码（可选）
- `page_size`: 每页数量（可选）

**返回格式：**
```json
{
    "count": 50,
    "next": null,
    "previous": null,
    "results": [
        {
            "id": 1,
            "username": "admin",
            "email": "admin@example.com",
            "is_active": true,
            "is_staff": true,
            "date_joined": "2024-01-01T00:00:00Z",
            "last_login": "2024-01-01T10:30:00Z"
        }
    ]
}
```

#### 6.1.2 创建用户
**接口地址：** `POST /hzadmin/admin/user/users/addUser/`

**请求头：** `Authorization: Bearer <token>`

**请求体：**
```json
{
    "username": "newuser",
    "email": "newuser@example.com",
    "password": "password123",
    "is_active": true,
    "is_staff": false
}
```

**返回格式：**
```json
{
    "code": 200,
    "message": "用户创建成功",
    "data": {
        "id": 2,
        "username": "newuser",
        "email": "newuser@example.com"
    }
}
```

#### 6.1.3 更新用户
**接口地址：** `PUT /hzadmin/admin/user/users/editUser/{user_id}/`

**请求头：** `Authorization: Bearer <token>`

**请求体：**
```json
{
    "email": "updated@example.com",
    "is_active": false
}
```

**返回格式：**
```json
{
    "code": 200,
    "message": "用户更新成功",
    "data": {
        "id": 2,
        "username": "newuser",
        "email": "updated@example.com"
    }
}
```

#### 6.1.4 删除用户
**接口地址：** `DELETE /hzadmin/admin/user/users/delete/`

**请求头：** `Authorization: Bearer <token>`

**返回格式：**
```json
{
    "code": 200,
    "message": "用户删除成功",
    "data": null
}
```

### 6.2 YOLO检测历史管理
**接口地址：** `GET /yolo/admin/detection-histories/`

**请求头：** `Authorization: Bearer <token>`

**查询参数：**
- `detection_type`: 检测类型（可选）
- `start_date`: 开始日期（可选）
- `end_date`: 结束日期（可选）
- `page`: 页码（可选）
- `page_size`: 每页数量（可选）

**返回格式：**
```json
{
    "count": 500,
    "next": "http://example.com/yolo/admin/detection-history/?page=2",
    "previous": null,
    "results": [
        {
            "id": 1,
            "detection_type": "image",
            "file_name": "test_image.jpg",
            "detection_count": 3,
            "confidence_avg": 0.85,
            "processing_time": 1.5,
            "model_used": "草莓病虫害-YOLOv12",
            "created_at": "2024-01-01T10:30:00Z",
            "user_info": {
                "ip_address": "192.168.1.100",
                "user_agent": "Mozilla/5.0..."
            }
        }
    ]
}
```

### 6.3 YOLO模型管理
**接口地址：** `GET /yolo/admin/models/`

**请求头：** `Authorization: Bearer <token>`

**返回格式：**
```json
{
    "count": 5,
    "next": null,
    "previous": null,
    "results": [
        {
            "id": 1,
            "name": "草莓病虫害-YOLOv12",
            "version": "v12",
            "path": "/path/to/model.pt",
            "description": "草莓病虫害检测模型",
            "accuracy": 92.5,
            "file_size": 293601280,
            "is_active": true,
            "created_at": "2024-01-01T00:00:00Z",
            "updated_at": "2024-01-01T00:00:00Z"
        }
    ]
}
```

### 6.4 图像识别历史管理
**接口地址：** `GET /image-recognition/admin/recognition-histories/`

**请求头：** `Authorization: Bearer <token>`

**查询参数：**
- `recognition_type`: 识别类型（可选）
- `start_date`: 开始日期（可选）
- `end_date`: 结束日期（可选）
- `page`: 页码（可选）
- `page_size`: 每页数量（可选）

**返回格式：**
```json
{
    "count": 300,
    "next": "http://example.com/image-recognition/admin/recognition-history/?page=2",
    "previous": null,
    "results": [
        {
            "id": 1,
            "recognition_type": "image",
            "file_name": "test_image.jpg",
            "predicted_class": "稻瘟病",
            "confidence": 0.95,
            "processing_time": 1.2,
            "model_used": "ResNet18",
            "created_at": "2024-01-01T10:30:00Z",
            "user_info": {
                "ip_address": "192.168.1.100",
                "user_agent": "Mozilla/5.0..."
            }
        }
    ]
}
```

### 6.5 图像识别模型管理
**接口地址：** `GET /image-recognition/admin/models/`

**请求头：** `Authorization: Bearer <token>`

**返回格式：**
```json
{
    "count": 3,
    "next": null,
    "previous": null,
    "results": [
        {
            "id": 1,
            "name": "ResNet18模型",
            "model_type": "ResNet18",
            "path": "/path/to/model.pth",
            "description": "基于ResNet18的病虫害识别模型",
            "accuracy": 95.5,
            "file_size": 47185920,
            "is_active": true,
            "created_at": "2024-01-01T00:00:00Z",
            "updated_at": "2024-01-01T00:00:00Z"
        }
    ]
}
```

---

## 7. 系统监控接口

### 7.1 系统信息
**接口地址：** `GET /hzadmin/monitor/overview/`

**请求头：** `Authorization: Bearer <token>`

**返回格式：**
```json
{
    "code": 200,
    "message": "获取成功",
    "data": {
        "cpu": {
            "usage_percent": 45.2,
            "core_count": 8,
            "load_average": [1.2, 1.5, 1.8]
        },
        "memory": {
            "total": 16777216000,
            "available": 8388608000,
            "used": 8388608000,
            "usage_percent": 50.0
        },
        "disk": {
            "total": 1000000000000,
            "used": 500000000000,
            "free": 500000000000,
            "usage_percent": 50.0
        },
        "network": {
            "bytes_sent": 1000000,
            "bytes_recv": 2000000,
            "packets_sent": 1000,
            "packets_recv": 2000
        },
        "processes": {
            "total": 150,
            "running": 5,
            "sleeping": 140,
            "zombie": 0
        },
        "gpu": {
            "available": true,
            "name": "NVIDIA GeForce RTX 3080",
            "memory_total": 10737418240,
            "memory_used": 2147483648,
            "usage_percent": 20.0,
            "temperature": 65
        },
        "system": {
            "platform": "Linux",
            "platform_version": "5.4.0-74-generic",
            "architecture": "x86_64",
            "hostname": "server01",
            "ip_address": "192.168.1.100",
            "mac_address": "00:11:22:33:44:55",
            "processor": "Intel Core i7-9700K"
        },
        "uptime": 86400,
        "boot_time": "2024-01-01T00:00:00Z"
    }
}
```

---

## 8. AI助手接口

### 8.1 获取聊天列表
**接口地址：** `GET /hzadmin/ai/chats/`

**请求头：** `Authorization: Bearer <token>`

**查询参数：**
- `query`: 搜索关键词（可选）
- `page`: 页码（可选，默认1）
- `page_size`: 每页数量（可选，默认10）

**返回格式：**
```json
{
    "count": 50,
    "next": null,
    "previous": null,
    "results": [
        {
            "id": 1,
            "title": "关于病虫害识别的问题",
            "created_at": "2024-01-01T10:30:00Z",
            "updated_at": "2024-01-01T11:00:00Z",
            "message_count": 5
        }
    ]
}
```

### 8.2 创建聊天
**接口地址：** `POST /hzadmin/ai/chats/create/`

**请求头：** `Authorization: Bearer <token>`

**请求体：**
```json
{
    "title": "聊天标题"
}
```

**返回格式：**
```json
{
    "code": 200,
    "message": "创建成功",
    "data": {
        "id": 1,
        "title": "聊天标题",
        "created_at": "2024-01-01T10:30:00Z"
    }
}
```

### 8.3 获取聊天详情
**接口地址：** `GET /hzadmin/ai/chats/{chat_id}/`

**请求头：** `Authorization: Bearer <token>`

**返回格式：**
```json
{
    "code": 200,
    "message": "获取成功",
    "data": {
        "id": 1,
        "title": "关于病虫害识别的问题",
        "created_at": "2024-01-01T10:30:00Z",
        "messages": [
            {
                "id": 1,
                "role": "user",
                "content": "什么是稻瘟病？",
                "created_at": "2024-01-01T10:30:00Z"
            },
            {
                "id": 2,
                "role": "assistant",
                "content": "稻瘟病是水稻的一种重要病害...",
                "created_at": "2024-01-01T10:31:00Z"
            }
        ]
    }
}
```

### 8.4 更新聊天
**接口地址：** `PUT /hzadmin/ai/chats/{chat_id}/update/`

**请求头：** `Authorization: Bearer <token>`

**请求体：**
```json
{
    "title": "新标题"
}
```

**返回格式：**
```json
{
    "code": 200,
    "message": "更新成功",
    "data": {
        "id": 1,
        "title": "新标题"
    }
}
```

### 8.5 删除聊天
**接口地址：** `POST /hzadmin/ai/chats/delete/`

**请求头：** `Authorization: Bearer <token>`

**请求体：**
```json
{
    "chat_ids": [1, 2, 3]
}
```

**返回格式：**
```json
{
    "code": 200,
    "message": "删除成功",
    "data": null
}
```

### 8.6 发送消息
**接口地址：** `POST /hzadmin/ai/chats/{chat_id}/message/`

**请求头：** `Authorization: Bearer <token>`

**请求体：**
```json
{
    "message": "用户消息内容"
}
```

**返回格式：**
```json
{
    "code": 200,
    "message": "发送成功",
    "data": {
        "user_message": {
            "id": 1,
            "role": "user",
            "content": "用户消息内容",
            "created_at": "2024-01-01T10:30:00Z"
        },
        "ai_response": {
            "id": 2,
            "role": "assistant",
            "content": "AI回复内容",
            "created_at": "2024-01-01T10:31:00Z"
        }
    }
}
```

---

## 9. 通用说明

### 9.1 错误码说明

| 错误码 | 说明 |
|--------|------|
| 200 | 请求成功 |
| 400 | 请求参数错误 |
| 401 | 未授权，需要登录 |
| 403 | 权限不足 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

### 9.2 通用响应格式

所有API接口都遵循统一的响应格式：

```json
{
    "code": 200,
    "message": "操作成功",
    "data": {}
}
```

- `code`: 状态码
- `message`: 响应消息
- `data`: 响应数据（可能为null、对象或数组）

### 9.3 分页格式

列表接口使用Django REST Framework的标准分页格式：

```json
{
    "count": 100,
    "next": "http://example.com/api/endpoint/?page=2",
    "previous": null,
    "results": []
}
```

- `count`: 总记录数
- `next`: 下一页链接
- `previous`: 上一页链接
- `results`: 当前页数据

### 9.4 认证说明

大部分接口需要在请求头中携带认证token：

```
Authorization: Bearer <your_token_here>
```

部分公共接口（如登录、注册、图像识别等）不需要认证。

### 9.5 文件上传限制

**支持的文件类型：**
- 图片：jpg, jpeg, png, gif, bmp, webp
- 视频：mp4, avi, mov
- 文档：pdf, doc, docx, txt, md
- 压缩包：zip, rar, 7z

**文件大小限制：**
- 图片文件：最大10MB
- 视频文件：最大100MB
- 其他文件：最大50MB

### 9.6 系统监控说明

系统监控接口提供实时的服务器性能数据，包括：
- CPU使用率和负载
- 内存使用情况
- 磁盘空间使用
- 网络流量统计
- 进程监控
- GPU使用情况（如果可用）
- 系统基本信息

### 9.7 AI助手说明

AI助手功能提供智能对话服务，支持：
- 多轮对话管理
- 聊天历史记录
- 上下文理解
- 病虫害相关问题解答
- 农业技术咨询

---

**文档版本：** v1.1  
**最后更新：** 2025-01-08  
**维护者：** 智能病虫害识别系统开发团队

### 更新日志

**v1.1 (2025-01-08)**
- 更新WebSocket接口文档，基于实际的websocketserver.py实现
- 添加摄像头实时检测接口详细说明 (ws://0.0.0.0:8765)
- 添加视频处理接口详细说明 (ws://0.0.0.0:8766)
- 补充草莓病虫害检测模型的10种检测类别
- 添加技术特点和使用示例
- 完善消息类型和数据格式说明

**v1.0 (2024-01-01)**
- 初始版本发布
- 包含基础API接口文档