'use client'

import { useMemo, useState } from 'react'

function currency(n: number){
	return n.toLocaleString(undefined,{ style:'currency', currency:'USD' })
}

export default function MortgageCalculator({ price }: { price: number }){
	const [downPct, setDownPct] = useState(20)
	const [rate, setRate] = useState(6.5)
	const [termYears, setTermYears] = useState(30)
	const [taxAnnualPct, setTaxAnnualPct] = useState(1.2)
	const [insuranceMonthly, setInsuranceMonthly] = useState(80)
	const [hoaMonthly, setHoaMonthly] = useState(0)

	const results = useMemo(() => {
		const principal = price * (1 - downPct/100)
		const monthlyRate = rate/100/12
		const n = termYears*12
		const mortgage = monthlyRate === 0 ? principal/n : principal * (monthlyRate * Math.pow(1+monthlyRate, n)) / (Math.pow(1+monthlyRate, n) - 1)
		const taxes = (price * (taxAnnualPct/100)) / 12
		const total = mortgage + taxes + insuranceMonthly + hoaMonthly
		return { mortgage, taxes, total }
	}, [price, downPct, rate, termYears, taxAnnualPct, insuranceMonthly, hoaMonthly])

	return (
		<div className="bg-white rounded-lg shadow-sm p-6">
			<h3 className="text-lg font-bold text-gray-900 mb-4">Mortgage Calculator</h3>
			<div className="space-y-4">
				<div className="grid grid-cols-2 gap-3">
					<label className="text-sm text-gray-600">Down Payment %
						<input type="range" min={0} max={80} value={downPct} onChange={(e)=>setDownPct(Number(e.target.value))} className="w-full"/>
						<div className="font-medium">{downPct}%</div>
					</label>
					<label className="text-sm text-gray-600">Interest Rate %
						<input type="range" min={0} max={15} step={0.1} value={rate} onChange={(e)=>setRate(Number(e.target.value))} className="w-full"/>
						<div className="font-medium">{rate}%</div>
					</label>
					<label className="text-sm text-gray-600">Term (years)
						<input type="range" min={5} max={40} step={5} value={termYears} onChange={(e)=>setTermYears(Number(e.target.value))} className="w-full"/>
						<div className="font-medium">{termYears} yrs</div>
					</label>
					<label className="text-sm text-gray-600">Tax / yr %
						<input type="range" min={0} max={3} step={0.05} value={taxAnnualPct} onChange={(e)=>setTaxAnnualPct(Number(e.target.value))} className="w-full"/>
						<div className="font-medium">{taxAnnualPct}%</div>
					</label>
				</div>

				<div className="grid grid-cols-2 gap-3">
					<label className="text-sm text-gray-600">Insurance (mo)
						<input type="number" value={insuranceMonthly} onChange={(e)=>setInsuranceMonthly(Number(e.target.value))} className="input-field mt-1"/>
					</label>
					<label className="text-sm text-gray-600">HOA (mo)
						<input type="number" value={hoaMonthly} onChange={(e)=>setHoaMonthly(Number(e.target.value))} className="input-field mt-1"/>
					</label>
				</div>

				<div className="bg-gray-50 rounded-lg p-4 grid grid-cols-3 gap-3 text-center">
					<div>
						<div className="text-xs text-gray-600">Mortgage</div>
						<div className="text-lg font-semibold">{currency(results.mortgage)}</div>
					</div>
					<div>
						<div className="text-xs text-gray-600">Taxes</div>
						<div className="text-lg font-semibold">{currency(results.taxes)}</div>
					</div>
					<div>
						<div className="text-xs text-gray-600">Total / mo</div>
						<div className="text-xl font-bold text-primary-600">{currency(results.total)}</div>
					</div>
				</div>
			</div>
		</div>
	)
}
