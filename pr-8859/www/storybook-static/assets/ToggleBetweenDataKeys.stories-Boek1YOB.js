import{r as p,R as t}from"./iframe-CSYbsnRZ.js";import{L as n}from"./LineChart-BFSbJMKB.js";import{R as s}from"./zIndexSlice-BZRjrftc.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-C83Zq1Nr.js";import{X as d}from"./XAxis-CGWUrTA1.js";import{Y as y}from"./YAxis-Cs-1l8fn.js";import{L as u}from"./Legend-CI5FY_9-.js";import{L as h}from"./Line-C2PaWgex.js";import{T as g}from"./Tooltip-p_ZvW5rT.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C1W3xKPZ.js";import"./resolveDefaultProps-W4IkhYr-.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DrxA-jMo.js";import"./redux-toolkit.esm-xOZQZQtP.js";import"./index-DVj5b6P5.js";import"./index-Do1h1M-k.js";import"./viewport-DCkuO9OJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BPL8ULRm.js";import"./index-CSzeP254.js";import"./renderedTicksSlice-8bd7mGcK.js";import"./index-BLS8yhVN.js";import"./fillDefinitions-DX0xAMMr.js";import"./CartesianChart-BSPrTgQM.js";import"./chartDataContext-D_BzBxFh.js";import"./CategoricalChart-AD8jwDFw.js";import"./getTicks-DhD-bLb4.js";import"./Text-DbLetFU0.js";import"./ZIndexLayer-vO6FOyeH.js";import"./CartesianAxis-DxWXv2Rr.js";import"./tags-1ets24TJ.js";import"./Layer-B28sm5JX.js";import"./Label-CHJq413w.js";import"./types-C32iagKU.js";import"./zoomAnimationRegistry-DZLyU1hy.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DRCXuO2k.js";import"./symbol-DlqVlgjP.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-BdPxvokL.js";import"./step-CMXzN6P-.js";import"./useAnimationId-OZluSlqI.js";import"./dataEntryStyles-b55HGHKA.js";import"./ActivePoints-CHRiiXxK.js";import"./Dot-DGmPTIuk.js";import"./activeStyles-B9bO2kC4.js";import"./ErrorBarContext-BJ-BModZ.js";import"./SetGraphicalItem-B-DVTOZs.js";import"./useIsDotOffScreen--qVYAvDw.js";import"./ActiveShapeUtils-D3ZU4ddg.js";import"./useEffectiveDataKey-CufRAcIw.js";import"./Cross-BxO-GI94.js";import"./Rectangle-BPg-uMVz.js";import"./util-Dxo8gN5i.js";import"./Sector-BKT9lt-s.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
