import requests
import base64
import json
import os

# 读取图片文件
def read_image(file_path):
    with open(file_path, 'rb') as f:
        return f.read()

# 上传图片到Pilio.ai并获取抠图结果
def remove_background(image_data):
    # Pilio.ai的API端点
    url = "https://pilio.ai/api/remove-background"
    
    # 准备请求数据
    data = {
        "image": base64.b64encode(image_data).decode('utf-8'),
        "format": "png"
    }
    
    # 发送请求
    response = requests.post(url, json=data)
    
    if response.status_code == 200:
        return response.content
    else:
        print(f"Error: {response.status_code}")
        print(response.text)
        return None

# 保存抠图结果
def save_result(image_data, output_path):
    with open(output_path, 'wb') as f:
        f.write(image_data)

# 主函数
def main():
    # 输入图片路径
    input_path = "大头照.jpg"
    # 输出图片路径
    output_path = "大头照透明背景.png"
    
    # 读取图片
    print("读取图片中...")
    image_data = read_image(input_path)
    
    # 去除背景
    print("处理图片中...")
    result = remove_background(image_data)
    
    if result:
        # 保存结果
        print("保存结果中...")
        save_result(result, output_path)
        print(f"抠图完成！结果已保存到 {output_path}")
    else:
        print("抠图失败！")

if __name__ == "__main__":
    main()