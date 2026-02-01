"""
Upstage Solar LLM 연동 모듈
한국 이커머스 스타일 카피 & UX 제안 생성
"""

import os
import json
from dataclasses import dataclass
from typing import Dict, List, Optional, Union

import httpx
from dotenv import load_dotenv

from templates.prompt_env import SYSTEM_PROMPT

load_dotenv()


@dataclass
class LocalizedCopy:
    """현지화된 카피 결과"""
    original_text: str  # 영어 원문
    korean_copy: str  # 변환된 한국어 문구
    ux_rationale: str  # 기획적 근거
    recommended_style: dict  # 디자인 제안 (폰트, 색상 등)


class SolarLLM:
    """Upstage Solar LLM API를 사용한 한국화 카피 생성"""

    def __init__(self):
        self.api_key = os.getenv("SOLAR_API_KEY")
        self.base_url = "https://api.upstage.ai/v1/solar/chat/completions"
        self.model = "solar-pro"
        self.system_prompt = SYSTEM_PROMPT

    async def _call_api(self, messages: List[Dict], temperature: float = 0.7) -> str:
        """Solar LLM API를 호출합니다.

        Args:
            messages: 대화 메시지 리스트
            temperature: 응답 다양성 (0.0 ~ 1.0)

        Returns:
            LLM 응답 텍스트
        """
        async with httpx.AsyncClient(timeout=60.0) as client:
            headers = {
                "Authorization": f"Bearer {self.api_key}",
                "Content-Type": "application/json"
            }

            payload = {
                "model": self.model,
                "messages": messages,
                "temperature": temperature,
            }

            response = await client.post(
                self.base_url,
                headers=headers,
                json=payload
            )

            if response.status_code != 200:
                raise Exception(f"Solar LLM API 오류: {response.status_code} - {response.text}")

            result = response.json()
            return result["choices"][0]["message"]["content"]

    def _parse_json_response(self, response: str) -> Union[Dict, List]:
        """LLM 응답에서 JSON을 파싱합니다."""
        # 코드 블록 제거
        if "```json" in response:
            response = response.split("```json")[1].split("```")[0]
        elif "```" in response:
            response = response.split("```")[1].split("```")[0]

        return json.loads(response.strip())

    async def localize_copy(
        self,
        markdown_text: str,
        layout_info: Optional[Dict] = None
    ) -> List[Dict]:
        """Document Parse 결과를 한국 시장 UX 초현지화로 현지화합니다.

        Args:
            markdown_text: Document Parse에서 추출한 Markdown 텍스트
            layout_info: 레이아웃 정보 (요소 위치, 타입 등)

        Returns:
            현지화된 카피 리스트
        """
        layout_context = ""
        if layout_info:
            layout_context = f"""
## 레이아웃 정보
{json.dumps(layout_info, ensure_ascii=False, indent=2)}
"""

        user_prompt = f"""다음은 해외 서비스 화면에서 추출한 텍스트입니다.

## 원본 텍스트 (Markdown)
{markdown_text}
{layout_context}

위 텍스트에서 현지화가 필요한 모든 문구를 찾아 한국 시장에 맞는 UX 초현지화(Transcreation)로 변환해주세요.
버튼, 헤드라인, 설명 문구, 가격·단위 표기 등 요소 유형에 맞게 자연스러운 한국어로 제안하세요.

다음 JSON 배열 형식으로 응답해주세요:
[
    {{
        "original_text": "영어 원문",
        "korean_copy": "한국어 변환 문구",
        "element_type": "button/headline/description/price/badge 중 하나",
        "thought_process": "이 문구를 분석할 때 고려한 것: 1) 원문의 의도 파악, 2) 한국 사용자 기대와 문맥, 3) 톤·길이·가독성 선택 이유 (특정 경쟁사·브랜드 이름을 언급하지 말 것)",
        "ux_rationale": "최종 결정 이유 (1-2문장)",
        "alternatives": ["대안1", "대안2"],
        "recommended_style": {{
            "font_size": "16px",
            "font_weight": "bold",
            "color": "#FF5722",
            "background": "#FFF3E0",
            "additional_notes": "추가 디자인 제안"
        }},
        "reference": "참고한 톤 또는 원칙 (예: 능동형 강조, 두괄식 등). 특정 기업·서비스명은 넣지 말 것."
    }}
]

주의사항:
- 모든 텍스트 요소를 빠짐없이 분석하세요.
- thought_process와 reference에는 특정 경쟁사·이커머스 브랜드(쿠팡, 무신사, 29CM 등) 이름을 넣지 마세요. 원칙과 톤만 설명하세요.
- JSON만 출력하고 다른 설명은 하지 마세요."""

        messages = [
            {"role": "system", "content": self.system_prompt},
            {"role": "user", "content": user_prompt}
        ]

        response = await self._call_api(messages, temperature=0.7)

        try:
            return self._parse_json_response(response)
        except json.JSONDecodeError:
            return [{
                "original_text": markdown_text[:100],
                "korean_copy": response,
                "ux_rationale": "JSON 파싱 실패 - 원본 응답 반환",
                "recommended_style": {}
            }]

    async def convert_single_copy(
        self,
        original_text: str,
        element_type: str = "general"
    ) -> dict:
        """단일 텍스트를 한국 시장 UX 현지화로 변환합니다.

        Args:
            original_text: 변환할 영어 원문
            element_type: 요소 타입 (button, headline, description, price, badge 등)

        Returns:
            LocalizedCopy 형식의 딕셔너리
        """
        type_guidance = {
            "button": "버튼 문구입니다. 행동을 유도하는 능동형, 직관적인 한국어로 변환하세요.",
            "headline": "헤드라인입니다. 핵심을 앞에 두는 두괄식, 읽기 쉬운 문구로 변환하세요.",
            "description": "설명 문구입니다. 읽기 쉽고 문맥에 맞는 톤으로 변환하세요.",
            "price": "가격·단위 정보입니다. 한국 표준(원화, Km, 섭씨 등)으로 변환하세요.",
            "badge": "뱃지/태그입니다. 짧고 명확한 한국어로 변환하세요.",
            "error": "에러 메시지입니다. 사용자 친화적이고 해결 방법을 안내하는 톤으로 변환하세요.",
            "general": "일반 UI 텍스트입니다. 자연스러운 한국어로 변환하세요."
        }

        guidance = type_guidance.get(element_type, type_guidance["general"])

        user_prompt = f"""다음 텍스트를 한국 시장에 맞는 UX 현지화로 변환해주세요.

원문: {original_text}
요소 타입: {element_type}
가이드: {guidance}

다음 JSON 형식으로 응답해주세요:
{{
    "original_text": "{original_text}",
    "korean_copy": "변환된 한국어 문구",
    "ux_rationale": "변환 근거 설명",
    "recommended_style": {{
        "font_size": "권장 폰트 크기",
        "font_weight": "normal 또는 bold",
        "color": "권장 텍스트 색상 (HEX)",
        "background": "권장 배경 색상 (HEX, 필요시)",
        "additional_notes": "추가 디자인 제안"
    }}
}}

JSON만 출력하세요."""

        messages = [
            {"role": "system", "content": self.system_prompt},
            {"role": "user", "content": user_prompt}
        ]

        response = await self._call_api(messages, temperature=0.7)

        try:
            return self._parse_json_response(response)
        except json.JSONDecodeError:
            return {
                "original_text": original_text,
                "korean_copy": response.strip(),
                "ux_rationale": "JSON 파싱 실패",
                "recommended_style": {}
            }

    async def generate_cta_variants(self, original_cta: str, context: str = "") -> List[Dict]:
        """CTA 버튼의 여러 한국어 변형을 생성합니다.

        Args:
            original_cta: 원본 CTA 텍스트
            context: 버튼이 사용되는 맥락

        Returns:
            CTA 변형 리스트 (각각 korean_copy, ux_rationale, recommended_style 포함)
        """
        user_prompt = f"""다음 CTA 버튼의 한국어 변형을 3가지 생성해주세요.

원본 CTA: {original_cta}
맥락: {context if context else "일반 서비스 화면"}

각 변형은 서로 다른 톤앤매너로 제안하세요:
1. 직접적/행동 유도 (능동형, 짧은 문구)
2. 친근/캐주얼 (해요체, 부담 없는 톤)
3. 격식/신뢰 (하십시오체, 전문적 톤)

특정 기업·브랜드명(쿠팡, 무신사, 29CM 등)은 언급하지 마세요.

다음 JSON 배열 형식으로 응답해주세요:
[
    {{
        "original_text": "{original_cta}",
        "korean_copy": "한국어 CTA",
        "ux_rationale": "이 톤을 선택한 이유",
        "recommended_style": {{
            "font_size": "16px",
            "font_weight": "bold",
            "color": "#FFFFFF",
            "background": "#버튼배경색",
            "additional_notes": "버튼 스타일 제안"
        }},
        "style_type": "direct/casual/formal"
    }}
]

JSON만 출력하세요."""

        messages = [
            {"role": "system", "content": self.system_prompt},
            {"role": "user", "content": user_prompt}
        ]

        response = await self._call_api(messages, temperature=0.8)

        try:
            return self._parse_json_response(response)
        except json.JSONDecodeError:
            return [{
                "original_text": original_cta,
                "korean_copy": response.strip(),
                "ux_rationale": "JSON 파싱 실패",
                "recommended_style": {},
                "style_type": "unknown"
            }]

    async def analyze_full_page(
        self,
        markdown_text: str,
        layout_info: Optional[Dict] = None
    ) -> Dict:
        """전체 페이지를 분석하여 종합 현지화 리포트를 생성합니다.

        Args:
            markdown_text: Document Parse에서 추출한 Markdown 텍스트
            layout_info: 레이아웃 정보

        Returns:
            종합 분석 리포트
        """
        user_prompt = f"""다음 해외 서비스 페이지를 분석하고 한국 시장용 현지화 리포트를 작성해주세요.

## 원본 텍스트
{markdown_text}

## 레이아웃 정보
{json.dumps(layout_info, ensure_ascii=False, indent=2) if layout_info else "정보 없음"}

다음 JSON 형식으로 종합 리포트를 작성해주세요:
{{
    "summary": "전체 페이지 분석 요약 (2-3문장)",
    "page_type": "페이지 유형 (랜딩/대시보드/폼/결제/상품 등)",
    "priority_items": [
        {{
            "original_text": "우선 수정 필요한 원문",
            "korean_copy": "수정 제안",
            "ux_rationale": "수정 이유",
            "recommended_style": {{}},
            "priority": "high/medium/low"
        }}
    ],
    "cta_analysis": [
        {{
            "original_text": "CTA 원문",
            "korean_copy": "한국어 CTA",
            "ux_rationale": "변환 근거",
            "recommended_style": {{}}
        }}
    ],
    "cultural_adaptations": [
        "문화적 적응 필요 사항 1",
        "문화적 적응 필요 사항 2"
    ],
    "design_recommendations": [
        "디자인 개선 제안 1",
        "디자인 개선 제안 2"
    ]
}}

JSON만 출력하세요."""

        messages = [
            {"role": "system", "content": self.system_prompt},
            {"role": "user", "content": user_prompt}
        ]

        response = await self._call_api(messages, temperature=0.7)

        try:
            return self._parse_json_response(response)
        except json.JSONDecodeError:
            return {
                "summary": response,
                "page_type": "unknown",
                "priority_items": [],
                "cta_analysis": [],
                "cultural_adaptations": [],
                "design_recommendations": [],
                "raw_response": response
            }
