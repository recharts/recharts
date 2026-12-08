import{r as p,R as t}from"./iframe-76lPRmCK.js";import{L as n}from"./LineChart-CiRbn-um.js";import{R as s}from"./zIndexSlice-78B4sQUk.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-D0kej-eo.js";import{X as d}from"./XAxis-CeHWZIfR.js";import{Y as y}from"./YAxis-Dc0j_Cz4.js";import{L as u}from"./Legend-CQZehyUB.js";import{L as h}from"./Line-CV2iYeRo.js";import{T as g}from"./Tooltip-DI5BTyCQ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BrK-Aryd.js";import"./resolveDefaultProps-BfyxItwW.js";import"./get-cmkoey9f.js";import"./axisSelectors-BxITNBiW.js";import"./redux-toolkit.esm-yRU8SLY8.js";import"./index-B975qK5B.js";import"./index-BM6xXtsm.js";import"./polarAxisSelectors-KWIFXb9n.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CLUY1ETt.js";import"./index-BMsBarW3.js";import"./index-D-zUaDrn.js";import"./renderedTicksSlice-75xhJAcv.js";import"./index-n2xnZ2a-.js";import"./fillDefinitions-BTZ0tgSM.js";import"./CartesianChart-armW5EbT.js";import"./chartDataContext-VntjW93M.js";import"./CategoricalChart-BjdNeZus.js";import"./CartesianAxis-CFIoFlQq.js";import"./Layer-Bl4_p7tQ.js";import"./Text-BbpnDADx.js";import"./ZIndexLayer-nTtyjQ_y.js";import"./Label-ZBDNvnVA.js";import"./types-DenrudN8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-BgX9PhQk.js";import"./symbol-8CqJa3yJ.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CrLxrl6s.js";import"./uniqBy-CMdL50NP.js";import"./iteratee-CXsqtLH9.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BXb_S4M7.js";import"./Curve-CtLise9H.js";import"./step-j0z1Q9Df.js";import"./useZoomAwareAnimation-COnylpsr.js";import"./dataEntryStyles-DRwXtOFr.js";import"./ActivePoints-C8PL7hwA.js";import"./Dot-SzxmAKW4.js";import"./activeStyles-D87wh8s_.js";import"./useAnimationId-zHM8H0JV.js";import"./ErrorBarContext-BQq0_Wa6.js";import"./SetGraphicalItem-4PKddJ8E.js";import"./ActiveShapeUtils-CdwKqwjG.js";import"./useEffectiveDataKey-lk57BKyR.js";import"./Cross-BDUTLbao.js";import"./Rectangle-C_wWL1Xb.js";import"./util-Dxo8gN5i.js";import"./Sector-B7ht_Viz.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
