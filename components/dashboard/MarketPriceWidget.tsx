import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { LineChartIcon } from '../../constants';
import { useLanguage } from '../../contexts/LanguageContext';
import type { HistoricalPricePoint, PriceForecast } from '../../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface AiChatMessage {
    id: number;
    sender: 'user' | 'bot';
    text: string;
    forecast?: PriceForecast;
}

const MarketPriceWidget: React.FC = () => {
    const { t } = useLanguage();
    const chatContainerRef = useRef<HTMLDivElement>(null);
    const commodities = t.marketPriceWidget.commodities;
    const commodityKeys = Object.keys(commodities);

    const [selectedCommodity, setSelectedCommodity] = useState<string>(commodityKeys[0]);
    const [messages, setMessages] = useState<AiChatMessage[]>([]);
    const [userInput, setUserInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const historicalData: { [key: string]: HistoricalPricePoint[] } = t.marketPriceWidget.historicalData;
    const currentChartData = historicalData[selectedCommodity];

    useEffect(() => {
        setMessages([{ id: Date.now(), sender: 'bot', text: t.marketPriceWidget.initialMessage }]);
    }, [t, selectedCommodity]);

    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!userInput.trim() || isLoading) return;

        const userMessage: AiChatMessage = { id: Date.now(), text: userInput, sender: 'user' };
        setMessages(prev => [...prev, userMessage]);
        setUserInput('');
        setIsLoading(true);
        setError(null);

        const prompt = `
You are an expert agricultural market analyst AI. Your task is to predict the future market price for a given commodity based on historical data and the user's query.

Historical Price Data for ${selectedCommodity} (in ₹/Quintal for the last 12 months):
${JSON.stringify(currentChartData)}

User's Query: "${userInput}"

Based on the provided historical data and your knowledge of market trends, seasonality, and economic factors, generate a price forecast.

Respond ONLY in JSON format with the following schema:
{
  "forecastText": "A concise, conversational summary of the forecast.",
  "predictedRange": "The predicted price range, e.g., '₹2800 - ₹3200'.",
  "confidence": "Your confidence level in this prediction (e.g., 'High', 'Medium', 'Low').",
  "analysis": "A brief analysis explaining the key factors driving your prediction (e.g., seasonal demand, harvest cycles, market sentiment)."
}
        `;
        
        try {
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
                config: {
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            forecastText: { type: Type.STRING },
                            predictedRange: { type: Type.STRING },
                            confidence: { type: Type.STRING },
                            analysis: { type: Type.STRING }
                        },
                        required: ["forecastText", "predictedRange", "confidence", "analysis"]
                    }
                }
            });

            const forecastResult: PriceForecast = JSON.parse(response.text);

            const botMessage: AiChatMessage = {
                id: Date.now() + 1,
                sender: 'bot',
                text: forecastResult.forecastText,
                forecast: forecastResult
            };
            setMessages(prev => [...prev, botMessage]);

        } catch (err) {
            console.error("Gemini AI Error:", err);
            setError(t.marketPriceWidget.error);
            setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'bot', text: t.marketPriceWidget.error }]);
        } finally {
            setIsLoading(false);
        }
    };
    
    const renderForecast = (forecast: PriceForecast) => (
        <div className="bg-gray-900/50 p-4 rounded-lg mt-2 animate-fadeInUp border border-gray-700/50">
            <h4 className="text-center text-md font-bold text-brand-yellow mb-3">{t.marketPriceWidget.forecastResult}</h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-center mb-3">
                <div className="bg-gray-800 p-2 rounded-md">
                    <p className="text-gray-400 text-xs">{t.marketPriceWidget.predictedRange}</p>
                    <p className="font-semibold text-white">{forecast.predictedRange}</p>
                </div>
                <div className="bg-gray-800 p-2 rounded-md">
                    <p className="text-gray-400 text-xs">{t.marketPriceWidget.confidence}</p>
                    <p className="font-semibold text-white">{forecast.confidence}</p>
                </div>
            </div>
            <div>
                <h5 className="font-semibold text-white mb-1 text-sm">{t.marketPriceWidget.analysis}</h5>
                <p className="text-gray-300 text-sm">{forecast.analysis}</p>
            </div>
        </div>
    );

    return (
        <div className="bg-gray-800/50 p-6 rounded-2xl shadow-lg flex flex-col h-full border border-gray-800 hover:border-gray-700 transition-all duration-300">
            <h2 className="text-2xl font-bold mb-1 text-white flex items-center">
                <div className="text-brand-yellow mr-3"><LineChartIcon className="w-6 h-6" /></div>
                {t.marketPriceWidget.title}
            </h2>
            <p className="text-gray-400 mb-4">{t.marketPriceWidget.subtitle}</p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-grow">
                {/* Chart Section */}
                <div className="bg-gray-900/50 p-4 rounded-lg flex flex-col">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-semibold text-white">{t.marketPriceWidget.historicalPrice}</h3>
                        <select
                            value={selectedCommodity}
                            onChange={(e) => setSelectedCommodity(e.target.value)}
                            className="bg-gray-700 border border-gray-600 text-white text-sm rounded-md px-2 py-1 focus:outline-none focus:ring-1 focus:ring-brand-yellow"
                        >
                            {commodityKeys.map(key => (
                                <option key={key} value={key}>{commodities[key]}</option>
                            ))}
                        </select>
                    </div>
                    <div className="flex-grow w-full min-h-[250px]">
                        <ResponsiveContainer>
                            <LineChart data={currentChartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                                <XAxis dataKey="date" stroke="#A0AEC0" fontSize={12} />
                                <YAxis stroke="#A0AEC0" fontSize={12} />
                                <Tooltip contentStyle={{ backgroundColor: '#1A202C', border: '1px solid #4A5568' }} />
                                <Legend wrapperStyle={{ fontSize: '14px' }}/>
                                <Line type="monotone" dataKey="price" name={selectedCommodity} stroke="#FFE77A" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }}/>
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* AI Chat Section */}
                <div className="bg-gray-900/50 rounded-lg flex flex-col min-h-[400px]">
                     <div ref={chatContainerRef} className="flex-1 p-4 overflow-y-auto space-y-4">
                        {messages.map(msg => (
                            <div key={msg.id} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                {msg.sender === 'bot' && <div className="w-8 h-8 rounded-full bg-brand-green flex-shrink-0 text-white flex items-center justify-center font-bold text-xs">AI</div>}
                                <div className={`max-w-md px-4 py-2.5 rounded-2xl ${msg.sender === 'user' ? 'bg-brand-yellow text-gray-900 rounded-br-lg' : 'bg-gray-700 text-white rounded-bl-lg'}`}>
                                    <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                                    {msg.forecast && renderForecast(msg.forecast)}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex items-start gap-3 justify-start">
                                <div className="w-8 h-8 rounded-full bg-brand-green flex-shrink-0 text-white flex items-center justify-center font-bold text-xs">AI</div>
                                <div className="max-w-md px-4 py-2.5 rounded-2xl bg-gray-700 text-white rounded-bl-lg">
                                    <p className="text-sm italic text-gray-400">{t.marketPriceWidget.typing}</p>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="p-4 border-t border-gray-700">
                         <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                            <input
                                type="text"
                                value={userInput}
                                onChange={(e) => setUserInput(e.target.value)}
                                placeholder={t.marketPriceWidget.inputPlaceholder}
                                disabled={isLoading}
                                className="flex-1 px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-yellow transition-shadow disabled:opacity-50"
                            />
                            <button type="submit" disabled={isLoading || !userInput.trim()} className="bg-brand-yellow p-2 rounded-lg text-gray-900 hover:bg-yellow-300 disabled:opacity-50 disabled:cursor-not-allowed">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" /></svg>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MarketPriceWidget;