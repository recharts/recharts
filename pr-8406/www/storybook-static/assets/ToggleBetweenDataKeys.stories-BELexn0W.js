import{r as p,R as t}from"./iframe-Bckm5bSq.js";import{L as n}from"./LineChart-D5CbpEUY.js";import{R as s}from"./zIndexSlice-Dc5JtI-c.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BlZaK0yS.js";import{X as d}from"./XAxis-ByQQOZqU.js";import{Y as y}from"./YAxis-BL4SoSjY.js";import{L as u}from"./Legend-6OS_C4cd.js";import{L as h}from"./Line-DcZhpnOt.js";import{T as g}from"./Tooltip-m3teqYpQ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-TzGSj_9B.js";import"./resolveDefaultProps-CGI_cmml.js";import"./get-cmkoey9f.js";import"./axisSelectors-dvWK1XrU.js";import"./redux-toolkit.esm-99cO2mLl.js";import"./index-Cjrycft9.js";import"./index-DBP3cwFb.js";import"./polarAxisSelectors-C9Jrsgsn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BvBwnoAm.js";import"./index-pJuYo8T5.js";import"./index-CDbvXbZO.js";import"./renderedTicksSlice-HVGeZEO5.js";import"./index-wwkARlKu.js";import"./fillDefinitions-BEzn8evV.js";import"./CartesianChart-goz5FU2o.js";import"./chartDataContext-BUT4mBJw.js";import"./CategoricalChart-BylKW6yB.js";import"./CartesianAxis-BUUiV1vm.js";import"./Layer-DVeIVx2x.js";import"./Text-DcckGGFG.js";import"./ZIndexLayer-Ce0BzuUL.js";import"./Label-BET-qtSR.js";import"./types-CB5aRVN8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-CXzRiPRq.js";import"./symbol-IDoegTkk.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DEJFGpDN.js";import"./uniqBy-BWUW9bou.js";import"./iteratee-CuTkQ5LD.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BhVSMjcX.js";import"./Curve-HX9ilKik.js";import"./step-KZYahSzj.js";import"./useZoomAwareAnimation-BPSXg9xx.js";import"./dataEntryStyles-BvYCFRPB.js";import"./ActivePoints-D5-nL6ix.js";import"./Dot-YcBP5Mat.js";import"./activeStyles-k8EIJGbI.js";import"./useAnimationId-DpAyyOhG.js";import"./ErrorBarContext-Bck9rqac.js";import"./SetGraphicalItem-CUP2FA63.js";import"./ActiveShapeUtils-DruZJ-Tb.js";import"./useEffectiveDataKey-C4v9YVms.js";import"./Cross-tJuCCTNK.js";import"./Rectangle-BfhyAUT4.js";import"./util-Dxo8gN5i.js";import"./Sector-CtM2f3zz.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
