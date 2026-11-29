import{r as p,R as t}from"./iframe-CmRgD399.js";import{L as n}from"./LineChart-CNcecbh9.js";import{R as s}from"./zIndexSlice-B73vcrtS.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-B-VGaZQu.js";import{X as d}from"./XAxis-CUkCn6uc.js";import{Y as y}from"./YAxis-DwKs3EIb.js";import{L as u}from"./Legend-CmUd5jxc.js";import{L as h}from"./Line-pOkB8uac.js";import{T as g}from"./Tooltip-D70pPpcM.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-WdjS1FFC.js";import"./resolveDefaultProps-Ct4ZhpZg.js";import"./get-CjriyByo.js";import"./axisSelectors-CVBh2ZmV.js";import"./redux-toolkit.esm-cD3C730f.js";import"./index-CFiqg9VJ.js";import"./index-COoev-mg.js";import"./polarAxisSelectors-DUkB9GQe.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-De9mOPKj.js";import"./index-zr-0PG8C.js";import"./index-N8UVGYoE.js";import"./renderedTicksSlice-C3u-RNM3.js";import"./index-LCIhVhqK.js";import"./fillDefinitions-WuGUMZHg.js";import"./CartesianChart-BAfIxIM3.js";import"./chartDataContext-6ETsal6o.js";import"./CategoricalChart-D8bq8NZe.js";import"./CartesianAxis-DVV5YGNZ.js";import"./Layer-Chg0BFk_.js";import"./Text-DPcL0PwZ.js";import"./ZIndexLayer-CcRFu1CL.js";import"./Label-C47qwOUR.js";import"./types-DIYavr-a.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-BogCKT-f.js";import"./symbol-CceCFxYL.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Bwps61Y2.js";import"./uniqBy-C11OQ2Ve.js";import"./iteratee-CpQpX6CF.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-t0NfrwOw.js";import"./Curve-CNwmlEG1.js";import"./step-BiMt83dw.js";import"./dataEntryStyles-KMBfCxyP.js";import"./ActivePoints-EixdLZT_.js";import"./Dot-BIEdy3s5.js";import"./activeStyles-DILV6qON.js";import"./useAnimationId-8c3c4Ew8.js";import"./ErrorBarContext-B9eXcttM.js";import"./SetGraphicalItem-CqXo-M5K.js";import"./ActiveShapeUtils-BwA1f0yg.js";import"./useEffectiveDataKey-CCx2eMth.js";import"./Cross-C0gbqnXA.js";import"./Rectangle-CrLFPJJa.js";import"./util-Dxo8gN5i.js";import"./Sector-Cs6m25i_.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dataKey, setDataKey] = useState('pv');
    return <>
        <button type="button" onClick={() => {
        if (dataKey === 'pv') {
          setDataKey('uv');
        } else {
          setDataKey('pv');
        }
      }}>
          Change Data Key
        </button>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart width={500} height={400} data={pageData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Legend />
            <Line type="monotone" dataKey={dataKey} stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      </>;
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,wt as __namedExportsOrder,Lt as default};
