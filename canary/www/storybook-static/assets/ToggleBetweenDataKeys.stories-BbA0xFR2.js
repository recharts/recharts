import{r as p,R as t}from"./iframe-B_uPn9bG.js";import{L as n}from"./LineChart-COvwplSw.js";import{R as s}from"./zIndexSlice-CuDQmpMJ.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Jm4aaXrT.js";import{X as d}from"./XAxis-B_0-STYe.js";import{Y as y}from"./YAxis-OGgCrdjl.js";import{L as u}from"./Legend-iuoyQwo-.js";import{L as h}from"./Line-F0S-7B7a.js";import{T as g}from"./Tooltip-DklEia1s.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-9qf739kQ.js";import"./resolveDefaultProps-D9mgShxD.js";import"./get-CjriyByo.js";import"./axisSelectors-Bak3mNNX.js";import"./redux-toolkit.esm--yLHUBGv.js";import"./index-DJpwXw-W.js";import"./index-DJv-wBOo.js";import"./polarAxisSelectors-B6moUGe2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dr_Sv6iM.js";import"./index-BWDCo9pX.js";import"./index-mqoT-TYz.js";import"./renderedTicksSlice-k-amvS1J.js";import"./index-Bj-j5vI-.js";import"./fillDefinitions-DQbfkwNN.js";import"./CartesianChart-B4RZfvSe.js";import"./chartDataContext-Do3DLpRu.js";import"./CategoricalChart-CZZs61z5.js";import"./CartesianAxis-D1Ka-rrL.js";import"./Layer--XHoncsl.js";import"./Text-Wgf0Ec7A.js";import"./ZIndexLayer-DORQRP57.js";import"./Label-CnzuQqb0.js";import"./types-B6YFCEnB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-D4E2a7G9.js";import"./symbol-CyzOz5sR.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DjugaH5F.js";import"./uniqBy-Bgo5fAz4.js";import"./iteratee-glMTku-k.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-DQdunC59.js";import"./Curve-BU05TiPn.js";import"./step-CrkIWiXR.js";import"./useZoomAwareAnimation-D4Wl-1rM.js";import"./dataEntryStyles-B7FHIT6_.js";import"./ActivePoints-B-1Mcx70.js";import"./Dot-BdEy85DG.js";import"./activeStyles-DW7ljsaC.js";import"./useAnimationId-C3W-xfHh.js";import"./ErrorBarContext-Dvh0nywF.js";import"./SetGraphicalItem-DS73EVe5.js";import"./ActiveShapeUtils-DTY_zhCi.js";import"./useEffectiveDataKey-Dt6OHyyu.js";import"./Cross-DMDFFDXu.js";import"./Rectangle-BBASs2aK.js";import"./util-Dxo8gN5i.js";import"./Sector-C72IcZAC.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
