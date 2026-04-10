export default async function handler(req, res) {
    // 设置CORS头
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ success: false, error: 'Method not allowed' });
    }

    try {
        const { apiKey, image } = req.body;

        if (!apiKey) {
            return res.status(400).json({ success: false, error: '请配置 API Key' });
        }
        if (!image) {
            return res.status(400).json({ success: false, error: '请上传图片' });
        }

        const prompt = `你是一位专业的数字图像取证专家。请仔细分析这张图片，寻找任何数字篡改的迹象（如 Photoshop 修改、AI 生成、克隆印章、边缘不自然、光影不一致等）。
                    
请以 JSON 格式返回分析结果，包含以下字段：
1. isEdited: 布尔值，如果图片明显经过修改则为 true。
2. confidence: 0-100 的数字，表示你的确定程度。
3. analysis: 详细的中文分析报告，解释你的判断依据。
4. editedAreas: 一个对象数组，每个对象包含：
   - box_2d: [ymin, xmin, ymax, xmax] 格式的数组，使用 0-1000 的归一化坐标。
   - label: 该区域修改内容的简短标签。
   - reason: 为什么认为该区域被修改了。

如果图片看起来是原始的，请将 isEdited 设为 false，并提供分析说明。`;

        const response = await fetch('https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'qwen-vl-max',
                messages: [
                    {
                        role: 'user',
                        content: [
                            { type: 'text', text: prompt },
                            { type: 'image_url', image_url: { url: image } }
                        ]
                    }
                ],
                response_format: { type: 'json_object' }
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || 'API 请求失败');
        }

        const data = await response.json();
        const result = JSON.parse(data.choices[0].message.content);

        res.status(200).json({ success: true, result });

    } catch (error) {
        console.error('API Error:', error);
        res.status(500).json({ success: false, error: error.message || '服务器错误' });
    }
}
