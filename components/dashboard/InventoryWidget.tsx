import React, { useState, useEffect, useMemo } from 'react';
import { InventoryIcon, PlusCircleIcon, DollarSignIcon, ArchiveIcon, VerifiedIcon, QrCodeIcon, TomatoIcon, CornIcon, PotatoIcon, GenericCropIcon, GovernmentIcon } from '../../constants';
import type { InventoryItem, SaleRecord, ComplianceStatus } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';

// Mock API call
const fetchInventory = (t: any): Promise<InventoryItem[]> => {
    const today = new Date().toLocaleDateString('en-CA');
    const farmName = t.dashboard.farmerWelcome.replace(/Welcome Back, |!|वापसी पर स्वागत है, |ଫେରି ଆସିବାକୁ ସ୍ୱାଗତ, /g, '');

    return new Promise(resolve => {
        setTimeout(() => {
            const mockData: Omit<InventoryItem, 'blockchainTxId' | 'qrCodeUrl'>[] = [
                { id: '1', cropName: t.inventoryWidget.mock.crop1, currentStock: 850, unit: 'kg', sales: [{ id: 's1', quantitySold: 150, pricePerUnit: 1.5, buyerType: 'private', buyer: 'Local Market', date: today }] },
                { id: '2', cropName: t.inventoryWidget.mock.crop2, currentStock: 5, unit: 'ton', sales: [] },
                { id: '3', cropName: t.inventoryWidget.mock.crop3, currentStock: 20, unit: 'quintal', sales: [] },
            ];

            const processedItems = mockData.map(item => {
                const txId = `0x${[...Array(40)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`;
                const qrData = `--- ${t.inventoryWidget.qrCodeData.title} ---\n${t.inventoryWidget.qrCodeData.crop}: ${item.cropName}\n${t.inventoryWidget.qrCodeData.harvested}: ${today}\n${t.inventoryWidget.qrCodeData.farm}: ${farmName}\n${t.inventoryWidget.qrCodeData.traceId}: ${txId}`;
                
                return { ...item, blockchainTxId: txId, qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(qrData)}` };
            });
            // FIX: Explicitly type mockData to satisfy the Promise's required type.
            const typedProcessedItems: InventoryItem[] = processedItems.map(item => ({
                ...item,
                unit: item.unit as 'kg' | 'ton' | 'quintal',
                sales: item.sales.map(s => ({...s, buyerType: 'private' as 'private' | 'government'}))
            }));
            resolve(typedProcessedItems);
        }, 1000);
    });
};

const Modal: React.FC<{ children: React.ReactNode, onClose: () => void, title: string }> = ({ children, onClose, title }) => {
    const { t } = useLanguage();
    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-gray-800 rounded-xl shadow-2xl max-w-md w-full overflow-hidden transform transition-all animate-popIn" onClick={(e) => e.stopPropagation()}>
                <div className="p-6">
                    <div className="flex justify-between items-center mb-4">
                         <h3 className="text-2xl font-bold text-white">{title}</h3>
                         <button onClick={onClose} className="text-gray-400 hover:text-white text-3xl" aria-label={t.inventoryWidget.close}>&times;</button>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
};

const InventoryWidget: React.FC = () => {
    const [inventory, setInventory] = useState<InventoryItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const { t } = useLanguage();

    const [isAddModalOpen, setAddModalOpen] = useState(false);
    const [isProvenanceModalOpen, setProvenanceModalOpen] = useState<InventoryItem | null>(null);
    const [expandedSaleCardId, setExpandedSaleCardId] = useState<string | null>(null);
    
    // Form States
    const [cropName, setCropName] = useState('');
    const [quantity, setQuantity] = useState<number | ''>('');
    const [unit, setUnit] = useState<'kg' | 'ton' | 'quintal'>('kg');
    const [saleQuantity, setSaleQuantity] = useState<number | ''>('');
    const [salePrice, setSalePrice] = useState<number | ''>('');
    const [buyerType, setBuyerType] = useState<'private' | 'government'>('private');
    const [buyer, setBuyer] = useState('');
    const [procurementId, setProcurementId] = useState('');
    const [agencyName, setAgencyName] = useState('');

    useEffect(() => {
        const loadInventory = async () => {
            try { setLoading(true); const data = await fetchInventory(t); setInventory(data); } 
            catch (err) { setError(t.inventoryWidget.error); } 
            finally { setLoading(false); }
        };
        loadInventory();
    }, [t]);

    const dashboardStats = useMemo(() => {
        if (!inventory || inventory.length === 0) return { totalValue: 0, uniqueCrops: 0, totalRevenue: 0 };
        const priceMap: { [key: string]: number } = { [t.inventoryWidget.mock.crop1.toLowerCase()]: 2.5, [t.inventoryWidget.mock.crop2.toLowerCase()]: 1.8, [t.inventoryWidget.mock.crop3.toLowerCase()]: 1.2, default: 1.5 };
        const getPrice = (name: string) => priceMap[name.toLowerCase()] || priceMap.default;
        const totalValue = inventory.reduce((acc, item) => acc + (item.currentStock * getPrice(item.cropName)), 0);
        const uniqueCrops = new Set(inventory.map(item => item.cropName)).size;
        const totalRevenue = inventory.flatMap(item => item.sales).reduce((acc, sale) => acc + (sale.quantitySold * sale.pricePerUnit), 0);
        return { totalValue, uniqueCrops, totalRevenue };
    }, [inventory, t]);

    const resetAddForm = () => { setCropName(''); setQuantity(''); setUnit('kg'); };
    const resetSaleForm = () => { setSaleQuantity(''); setSalePrice(''); setBuyerType('private'); setBuyer(''); setProcurementId(''); setAgencyName(''); };

    const handleAddHarvest = (e: React.FormEvent) => {
        e.preventDefault();
        if (!cropName || !quantity) return;
        const txId = `0x${[...Array(40)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`;
        const farmName = t.dashboard.farmerWelcome.replace(/Welcome Back, |!|वापसी पर स्वागत है, |ଫେରି ଆସିବାକୁ ସ୍ୱାଗତ, /g, '');
        const today = new Date().toLocaleDateString('en-CA');
        const qrData = `--- ${t.inventoryWidget.qrCodeData.title} ---\n${t.inventoryWidget.qrCodeData.crop}: ${cropName}\n${t.inventoryWidget.qrCodeData.harvested}: ${today}\n${t.inventoryWidget.qrCodeData.farm}: ${farmName}\n${t.inventoryWidget.qrCodeData.traceId}: ${txId}`;
        const newItem: InventoryItem = { id: Date.now().toString(), cropName, currentStock: quantity, unit, sales: [], blockchainTxId: txId, qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(qrData)}` };
        setInventory([newItem, ...inventory]);
        setAddModalOpen(false);
        resetAddForm();
    };

    const handleLogSale = (e: React.FormEvent, itemId: string) => {
        e.preventDefault();
        if (!saleQuantity || !salePrice || !itemId) return;
        const itemToSell = inventory.find(i => i.id === itemId);
        if (!itemToSell || saleQuantity > itemToSell.currentStock) {
            alert("Sale quantity cannot exceed current stock.");
            return;
        }

        const newSale: SaleRecord = {
            id: Date.now().toString(),
            quantitySold: saleQuantity,
            pricePerUnit: salePrice,
            date: new Date().toLocaleDateString('en-CA'),
            buyerType: buyerType,
            ...(buyerType === 'private' && { buyer: buyer }),
            ...(buyerType === 'government' && {
                procurementId: procurementId,
                agencyName: agencyName,
                qualityCheck: { status: 'pending', verifiedBy: null, timestamp: null },
                subsidy: { status: 'pending', verifiedBy: null, timestamp: null },
            }),
        };
        
        setInventory(inventory.map(item => item.id === itemId ? { ...item, currentStock: item.currentStock - saleQuantity, sales: [newSale, ...item.sales] } : item));
        setExpandedSaleCardId(null);
        resetSaleForm();
    };

    const handleApproveCompliance = (checkType: 'qualityCheck' | 'subsidy', itemId: string, saleId: string) => {
        const agentName = t.inventoryWidget.mock.agentName;
        const timestamp = new Date().toISOString();
        const newStatus = checkType === 'qualityCheck' ? 'approved' : 'processed';

        const updateLogic = (prevInventory: InventoryItem[]) => prevInventory.map(item => {
            if (item.id === itemId) {
                return {
                    ...item,
                    sales: item.sales.map(sale => {
                        if (sale.id === saleId) {
                            const updatedSale = { ...sale };
                            if (checkType === 'qualityCheck') {
                                updatedSale.qualityCheck = { status: newStatus, verifiedBy: agentName, timestamp };
                            } else if (checkType === 'subsidy') {
                                updatedSale.subsidy = { status: newStatus, verifiedBy: agentName, timestamp };
                            }
                            return updatedSale;
                        }
                        return sale;
                    })
                };
            }
            return item;
        });
        
        setInventory(updateLogic);
        setProvenanceModalOpen(prev => prev ? updateLogic([prev])[0] : null);
    };
    
    const getIconForCrop = (cropName: string) => {
        const lowerCropName = cropName.toLowerCase();
        if (lowerCropName.includes(t.inventoryWidget.mock.crop1.toLowerCase())) return <TomatoIcon className="w-12 h-12 text-red-400" />;
        if (lowerCropName.includes(t.inventoryWidget.mock.crop2.toLowerCase())) return <CornIcon className="w-12 h-12 text-yellow-400" />;
        if (lowerCropName.includes(t.inventoryWidget.mock.crop3.toLowerCase())) return <PotatoIcon className="w-12 h-12 text-yellow-600" />;
        return <GenericCropIcon className="w-12 h-12 text-green-400" />;
    };
    
    const renderComplianceStatus = (check: ComplianceStatus | undefined, checkType: 'qualityCheck' | 'subsidy', itemId: string, saleId: string) => {
        if (!check) return null;

        let statusText = t.inventoryWidget.journey.status.pending;
        let statusColor = "text-yellow-400";

        if (check.status === 'pending') {
            statusText = t.inventoryWidget.journey.status.pendingVerification;
        } else if (check.status === 'approved' || check.status === 'processed') {
            statusText = t.inventoryWidget.journey.status[check.status];
            statusColor = "text-green-400";
        } else if (check.status === 'rejected' || check.status === 'ineligible') {
            statusText = t.inventoryWidget.journey.status[check.status];
            statusColor = "text-red-400";
        }

        const title = checkType === 'qualityCheck' ? t.inventoryWidget.journey.qualityCheck : t.inventoryWidget.journey.subsidy;

        return (
            <div className="mt-2 p-2 bg-gray-700/50 rounded-md">
                <div className="flex justify-between items-center">
                    <div>
                        <p className="font-semibold text-sm text-white">{title}: <span className={statusColor}>{statusText}</span></p>
                        {check.verifiedBy && check.timestamp && (
                             <p className="text-xs text-gray-400">
                                {t.inventoryWidget.verification.verifiedBy.replace('{agent}', check.verifiedBy)} {' '}
                                {t.inventoryWidget.verification.verifiedOn.replace('{date}', new Date(check.timestamp).toLocaleDateString())}
                            </p>
                        )}
                    </div>
                    {check.status === 'pending' && (
                         <button onClick={() => handleApproveCompliance(checkType, itemId, saleId)} className="text-xs bg-brand-green hover:bg-brand-green-light text-white font-bold py-1 px-2 rounded">
                            {t.inventoryWidget.verification.approveButton}
                        </button>
                    )}
                </div>
            </div>
        );
    };

    const renderStatsDashboard = () => (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-gray-900/50 p-4 rounded-lg text-center"><p className="text-sm text-gray-400">{t.inventoryWidget.totalValue}</p><p className="text-3xl font-bold text-white">₹{dashboardStats.totalValue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p></div>
            <div className="bg-gray-900/50 p-4 rounded-lg text-center"><p className="text-sm text-gray-400">{t.inventoryWidget.uniqueCrops}</p><p className="text-3xl font-bold text-white">{dashboardStats.uniqueCrops}</p></div>
            <div className="bg-gray-900/50 p-4 rounded-lg text-center"><p className="text-sm text-gray-400">{t.inventoryWidget.totalRevenue}</p><p className="text-3xl font-bold text-white">₹{dashboardStats.totalRevenue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p></div>
        </div>
    );

    const renderContent = () => {
        if (loading) return <p className="text-gray-400 text-center flex-grow flex items-center justify-center">{t.inventoryWidget.loading}</p>;
        if (error) return <p className="text-red-400 text-center flex-grow flex items-center justify-center">{error}</p>;
        if (inventory.length === 0) return (
            <div className="text-center text-gray-500 flex-grow flex flex-col items-center justify-center p-8 bg-gray-900/50 rounded-lg">
                <ArchiveIcon className="w-16 h-16 mb-4 text-gray-600"/>
                <p className="font-semibold text-lg text-gray-400 mb-2">{t.inventoryWidget.noItems}</p>
                <button onClick={() => setAddModalOpen(true)} className="flex items-center gap-2 bg-brand-green hover:bg-brand-green-light text-white font-semibold py-2 px-4 rounded-lg transition-colors">
                    <PlusCircleIcon className="w-5 h-5"/>{t.inventoryWidget.addHarvest}
                </button>
            </div>
        );

        return (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 flex-grow overflow-y-auto pr-2 -mr-2" style={{maxHeight: '400px'}}>
                {inventory.map(item => {
                    const priceMap: { [key: string]: number } = { [t.inventoryWidget.mock.crop1.toLowerCase()]: 2.5, [t.inventoryWidget.mock.crop2.toLowerCase()]: 1.8, [t.inventoryWidget.mock.crop3.toLowerCase()]: 1.2, default: 1.5 };
                    const price = priceMap[item.cropName.toLowerCase()] || priceMap.default;
                    
                    return (
                        <div key={item.id} className="bg-gray-900/50 rounded-lg p-4 flex flex-col justify-between transition-all duration-300 hover:shadow-lg hover:shadow-brand-yellow/10 animate-popIn">
                           <div>
                               <div className="flex items-start gap-4">
                                   {getIconForCrop(item.cropName)}
                                   <div className="flex-grow">
                                       <h4 className="text-xl font-bold text-white">{item.cropName}</h4>
                                       <div className="flex items-center gap-2 mt-1 text-xs text-green-400 font-semibold">
                                           <VerifiedIcon className="w-4 h-4" /><span>{t.inventoryWidget.verifiedOnBlockchain}</span>
                                       </div>
                                   </div>
                               </div>
                               <div className="flex justify-between items-end my-3 bg-gray-800/60 p-3 rounded-md">
                                    <div>
                                        <p className="text-sm text-gray-400">{t.inventoryWidget.currentStock}</p>
                                        <p className="text-2xl font-bold text-brand-yellow leading-none">{item.currentStock.toLocaleString()} <span className="text-lg">{item.unit}</span></p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-gray-400">{t.inventoryWidget.estimatedValue}</p>
                                        <p className="text-lg font-semibold text-white leading-none">₹{(item.currentStock * price).toFixed(2)}</p>
                                    </div>
                               </div>
                                {expandedSaleCardId === item.id && (
                                    <form onSubmit={(e) => handleLogSale(e, item.id)} className="space-y-3 mt-3 animate-fadeIn">
                                        <div>
                                            <label className="block text-xs font-medium text-gray-400 mb-1">{t.inventoryWidget.buyerTypeLabel}</label>
                                            <div className="flex bg-gray-700 rounded-md p-0.5">
                                                <button type="button" onClick={() => setBuyerType('private')} className={`w-full text-sm py-1 rounded ${buyerType === 'private' ? 'bg-brand-yellow text-gray-900 font-semibold' : 'text-gray-300'}`}>{t.inventoryWidget.privateBuyer}</button>
                                                <button type="button" onClick={() => setBuyerType('government')} className={`w-full text-sm py-1 rounded ${buyerType === 'government' ? 'bg-brand-yellow text-gray-900 font-semibold' : 'text-gray-300'}`}>{t.inventoryWidget.governmentBuyer}</button>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <input type="number" placeholder={`${t.inventoryWidget.quantitySoldLabel} (${item.unit})`} value={saleQuantity} onChange={e => setSaleQuantity(Number(e.target.value))} max={item.currentStock} className="w-full text-sm px-2 py-1 bg-gray-700 text-white border border-gray-600 rounded-md" required />
                                            <input type="number" step="0.01" placeholder={t.inventoryWidget.pricePerUnitLabel} value={salePrice} onChange={e => setSalePrice(Number(e.target.value))} className="w-full text-sm px-2 py-1 bg-gray-700 text-white border border-gray-600 rounded-md" required />
                                        </div>
                                        {buyerType === 'private' ? (
                                             <input type="text" placeholder={t.inventoryWidget.buyerPlaceholder} value={buyer} onChange={e => setBuyer(e.target.value)} className="w-full text-sm px-2 py-1 bg-gray-700 text-white border border-gray-600 rounded-md" />
                                        ) : (
                                            <div className="space-y-2">
                                                <input type="text" placeholder={t.inventoryWidget.procurementIdPlaceholder} value={procurementId} onChange={e => setProcurementId(e.target.value)} className="w-full text-sm px-2 py-1 bg-gray-700 text-white border border-gray-600 rounded-md" required />
                                                <input type="text" placeholder={t.inventoryWidget.agencyNamePlaceholder} value={agencyName} onChange={e => setAgencyName(e.target.value)} className="w-full text-sm px-2 py-1 bg-gray-700 text-white border border-gray-600 rounded-md" required />
                                            </div>
                                        )}
                                        <div className="flex gap-2">
                                            <button type="button" onClick={() => { setExpandedSaleCardId(null); resetSaleForm(); }} className="w-full text-sm bg-gray-600 hover:bg-gray-500 text-white font-semibold py-1 rounded-md">{t.inventoryWidget.cancel}</button>
                                            <button type="submit" className="w-full text-sm bg-brand-green hover:bg-brand-green-light text-white font-bold py-1 rounded-md">{t.inventoryWidget.save}</button>
                                        </div>
                                    </form>
                                )}
                           </div>
                           <div className="flex items-center gap-2 mt-3">
                                <button onClick={() => { setExpandedSaleCardId(item.id === expandedSaleCardId ? null : item.id); resetSaleForm(); }} className="w-full flex items-center justify-center gap-2 bg-brand-yellow/80 hover:bg-brand-yellow text-gray-900 font-bold py-2 px-3 rounded-lg transition-colors text-sm">
                                    <DollarSignIcon/>{t.inventoryWidget.logSaleInline}
                                </button>
                                <button onClick={() => setProvenanceModalOpen(item)} className="w-full flex items-center justify-center gap-2 bg-gray-600 hover:bg-gray-500 text-white font-semibold py-2 px-3 rounded-lg transition-colors text-sm">
                                    <QrCodeIcon/>{t.inventoryWidget.viewProvenance}
                                </button>
                           </div>
                        </div>
                    )
                })}
            </div>
        );
    };

    return (
        <div className="bg-gray-800/50 p-6 rounded-2xl shadow-lg h-full flex flex-col border border-gray-800 hover:border-gray-700 transition-all duration-300 min-h-[500px]">
            <div className="flex justify-between items-center mb-4">
                 <h2 className="text-2xl font-bold text-white flex items-center">
                    <div className="text-brand-yellow mr-3"><InventoryIcon/></div>{t.inventoryWidget.title}
                </h2>
                <button onClick={() => setAddModalOpen(true)} className="flex items-center gap-2 bg-brand-green hover:bg-brand-green-light text-white font-semibold py-2 px-3 rounded-lg transition-colors">
                    <PlusCircleIcon className="w-5 h-5"/><span className="hidden sm:inline">{t.inventoryWidget.addHarvest}</span>
                </button>
            </div>
            
            {!loading && inventory.length > 0 && renderStatsDashboard()}
            <div className="flex-grow flex flex-col">{renderContent()}</div>

            {isAddModalOpen && (
                <Modal onClose={() => setAddModalOpen(false)} title={t.inventoryWidget.addModalTitle}>
                    <form onSubmit={handleAddHarvest} className="space-y-4">
                        <div><label htmlFor="cropName" className="block text-sm font-medium text-gray-300">{t.inventoryWidget.cropNameLabel}</label><input type="text" id="cropName" value={cropName} onChange={e => setCropName(e.target.value)} placeholder={t.inventoryWidget.cropNamePlaceholder} className="w-full mt-1 px-3 py-2 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-yellow" required /></div>
                        <div className="flex gap-4">
                            <div className="flex-1"><label htmlFor="quantity" className="block text-sm font-medium text-gray-300">{t.inventoryWidget.quantityLabel}</label><input type="number" id="quantity" value={quantity} onChange={e => setQuantity(Number(e.target.value))} className="w-full mt-1 px-3 py-2 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-yellow" required /></div>
                            <div className="flex-1"><label htmlFor="unit" className="block text-sm font-medium text-gray-300">{t.inventoryWidget.unitLabel}</label><select id="unit" value={unit} onChange={e => setUnit(e.target.value as any)} className="w-full mt-1 px-3 py-2 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-yellow"><option value="kg">{t.inventoryWidget.units.kg}</option><option value="quintal">{t.inventoryWidget.units.quintal}</option><option value="ton">{t.inventoryWidget.units.ton}</option></select></div>
                        </div>
                        <button type="submit" className="w-full bg-brand-green hover:bg-brand-green-light text-white font-bold py-2 px-4 rounded-lg">{t.inventoryWidget.addHarvestButton}</button>
                    </form>
                </Modal>
            )}
            
            {isProvenanceModalOpen && (
                <Modal onClose={() => setProvenanceModalOpen(null)} title={isProvenanceModalOpen.sales.some(s => s.buyerType === 'government') ? t.inventoryWidget.digitalReceiptTitle : t.inventoryWidget.provenanceModalTitle}>
                    <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700">
                        <div className="flex flex-col sm:flex-row gap-4 items-center">
                            <div className="flex-shrink-0 text-center bg-white p-2 rounded-lg shadow-md"><img src={isProvenanceModalOpen.qrCodeUrl} alt="Product QR Code" className="w-28 h-28" /></div>
                            <div className="flex-grow text-center sm:text-left"><h4 className="text-3xl font-bold text-white mb-1">{isProvenanceModalOpen.cropName}</h4><p className="text-xs text-gray-400 mt-1">{t.inventoryWidget.scanForDetails}</p></div>
                        </div>
                        <div className="mt-4 border-t border-gray-700 pt-3">
                             <p className="text-sm text-gray-300"><span className="font-semibold text-gray-400">{t.inventoryWidget.blockchainTxID}:</span> <code className="text-xs text-brand-yellow break-all">{isProvenanceModalOpen.blockchainTxId}</code></p>
                        </div>
                    </div>
                    <div className="mt-4">
                        <h5 className="font-bold text-lg text-brand-yellow mb-3">{t.inventoryWidget.supplyChainJourney}</h5>
                        <ol className="relative border-l-2 border-gray-600 space-y-6 pl-6">
                            {[...isProvenanceModalOpen.sales].reverse().map(sale => {
                                if (sale.buyerType === 'government') {
                                    return (
                                        <li key={sale.id}>
                                            <span className="absolute flex items-center justify-center w-6 h-6 bg-blue-800 rounded-full -left-3 ring-4 ring-gray-800"><GovernmentIcon className="w-4 h-4 text-white"/></span>
                                            <h6 className="font-semibold text-white">{t.inventoryWidget.journey.procuredBy.replace('{agency}', sale.agencyName || '')}</h6>
                                            <time className="block text-sm font-normal leading-none text-gray-400">{new Date(sale.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</time>
                                            <p className="text-xs text-gray-500 mt-1">ID: {sale.procurementId}</p>
                                            
                                            {renderComplianceStatus(sale.qualityCheck, 'qualityCheck', isProvenanceModalOpen.id, sale.id)}
                                            {renderComplianceStatus(sale.subsidy, 'subsidy', isProvenanceModalOpen.id, sale.id)}
                                        </li>
                                    )
                                }
                                return (
                                    <li key={sale.id}>
                                        <span className="absolute flex items-center justify-center w-6 h-6 bg-gray-700 rounded-full -left-3 ring-4 ring-gray-800"><DollarSignIcon className="w-4 h-4 text-brand-yellow"/></span>
                                        <h6 className="font-semibold text-white">Sold {sale.quantitySold} {isProvenanceModalOpen.unit} to {sale.buyer || 'Unknown'}</h6>
                                        <time className="block text-sm font-normal leading-none text-gray-400">{new Date(sale.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</time>
                                    </li>
                                )
                            })}
                             <li>
                                <span className="absolute flex items-center justify-center w-6 h-6 bg-brand-green rounded-full -left-3 ring-4 ring-gray-800"><ArchiveIcon className="w-4 h-4 text-white"/></span>
                                <h6 className="font-semibold text-white">{t.inventoryWidget.journeyStep1}</h6>
                                <time className="block text-sm font-normal leading-none text-gray-400">{new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</time>
                            </li>
                        </ol>
                    </div>
                </Modal>
            )}
        </div>
    );
};

export default InventoryWidget;