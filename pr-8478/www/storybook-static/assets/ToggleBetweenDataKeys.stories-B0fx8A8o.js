import{r as p,R as t}from"./iframe-Rj1JtEmh.js";import{L as n}from"./LineChart-CRKdPB5o.js";import{R as s}from"./zIndexSlice-ceCWHOp9.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CaesbQsv.js";import{X as d}from"./XAxis-C6WOXkh0.js";import{Y as y}from"./YAxis-BPM5clmt.js";import{L as u}from"./Legend-Ba3mu92X.js";import{L as h}from"./Line-0pmcYTRJ.js";import{T as g}from"./Tooltip-Da_XzMVt.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-qkW0YLbB.js";import"./resolveDefaultProps-DOZkznpS.js";import"./get-cmkoey9f.js";import"./axisSelectors-BtmZ5kQy.js";import"./redux-toolkit.esm-Dnvq8dJX.js";import"./index-DX97U3Aa.js";import"./index-QdHlB42V.js";import"./polarAxisSelectors-DCdckXKh.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BS9Da6Co.js";import"./index-BxyKiGOh.js";import"./index-CURfV8pF.js";import"./renderedTicksSlice-mhFboIBa.js";import"./index-DHhBJZGE.js";import"./fillDefinitions-DngMCX0i.js";import"./CartesianChart-BVynXdWy.js";import"./chartDataContext-p68pHrIM.js";import"./CategoricalChart-7mMy9zKA.js";import"./CartesianAxis-CHtTquIu.js";import"./Layer-BzsXRM-X.js";import"./Text-CPxqMXT_.js";import"./ZIndexLayer-CFoVvSyw.js";import"./Label-DbttauHL.js";import"./types-FRrvCNoX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-BJMzmucG.js";import"./symbol-Tm5qnoWs.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CuyslrrH.js";import"./uniqBy-OCBhpgmW.js";import"./iteratee-BiCypTx6.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-C-OL9Arh.js";import"./Curve-NKaU1si9.js";import"./step-BDcFsEei.js";import"./useZoomAwareAnimation-BdJxTk47.js";import"./dataEntryStyles-CkvOOdG_.js";import"./ActivePoints-GhmLTZZG.js";import"./Dot-C3KfIWml.js";import"./activeStyles-DJG13_cb.js";import"./useAnimationId-R-Dec-Xv.js";import"./ErrorBarContext-CC0kAHVZ.js";import"./SetGraphicalItem-CmlCQrHu.js";import"./ActiveShapeUtils-DOKoWIYH.js";import"./useEffectiveDataKey-DOiqxcZY.js";import"./Cross-DBhZyptm.js";import"./Rectangle-DaJ8Y9JF.js";import"./util-Dxo8gN5i.js";import"./Sector-BgwfZfbs.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
