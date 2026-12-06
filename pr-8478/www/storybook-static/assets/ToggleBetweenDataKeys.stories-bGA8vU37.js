import{r as p,R as t}from"./iframe-BAckiTda.js";import{L as n}from"./LineChart-6oaxJHaj.js";import{R as s}from"./zIndexSlice-DOqIufn7.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-D0yvy0aC.js";import{X as d}from"./XAxis-BsL85Y-h.js";import{Y as y}from"./YAxis-XEDccWB-.js";import{L as u}from"./Legend-B5-7_P_x.js";import{L as h}from"./Line-Bz2h0_2b.js";import{T as g}from"./Tooltip-Bg6AklOW.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BH2cVUyB.js";import"./resolveDefaultProps-WqViQFR_.js";import"./get-cmkoey9f.js";import"./axisSelectors-B3ylXVVk.js";import"./redux-toolkit.esm-LAPAyUXX.js";import"./index-CgTADvBe.js";import"./index-DV-H2wQv.js";import"./polarAxisSelectors-DEb0SWw8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-pAgp6x_N.js";import"./index-CKDHvBaB.js";import"./index-blGy-L0b.js";import"./renderedTicksSlice-DAVTJXnS.js";import"./index-DPoXaP3G.js";import"./fillDefinitions-BZfr1IQP.js";import"./CartesianChart-C9ZI-Hfs.js";import"./chartDataContext-C0X2dBp9.js";import"./CategoricalChart-9X-Hfb3f.js";import"./CartesianAxis-CJWeujrp.js";import"./Layer-Ce-q_0cF.js";import"./Text-CM3OYNiJ.js";import"./ZIndexLayer-DEzqFT7w.js";import"./Label-DRp-kao9.js";import"./types-CY4_E38V.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-BgQr43qa.js";import"./symbol-QjAZZsrO.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CX29cw49.js";import"./uniqBy-CDoX1GYJ.js";import"./iteratee-C-8NhxiV.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-9Y1NkBtK.js";import"./Curve-Cqd3BgyI.js";import"./step-DJo2zI0j.js";import"./useZoomAwareAnimation-7rDsfFb1.js";import"./dataEntryStyles-D7iE0KeG.js";import"./ActivePoints-sKK9X9cN.js";import"./Dot-BzqnOjAe.js";import"./activeStyles-BnxkXxtt.js";import"./useAnimationId-BbRg3YYd.js";import"./ErrorBarContext-CdhdEXI3.js";import"./SetGraphicalItem-3EsDPb3m.js";import"./ActiveShapeUtils-Bio7WX5t.js";import"./useEffectiveDataKey-BSDEqaq8.js";import"./Cross-CtbFYqjx.js";import"./Rectangle-CAqHjYek.js";import"./util-Dxo8gN5i.js";import"./Sector-rhdjomZE.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,xt as __namedExportsOrder,wt as default};
