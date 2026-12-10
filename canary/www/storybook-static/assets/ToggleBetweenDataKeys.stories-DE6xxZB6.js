import{r as p,R as t}from"./iframe-4zf67emj.js";import{L as m}from"./LineChart-CaZXex5G.js";import{R as s}from"./zIndexSlice-CmnnOi26.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-8Ay8pmDD.js";import{X as d}from"./XAxis-P14lHDjg.js";import{Y as y}from"./YAxis-DdJVXvXR.js";import{L as u}from"./Legend-Cg4CbgbO.js";import{L as h}from"./Line-qg2m5cRz.js";import{T as g}from"./Tooltip-Bl9ZdMEJ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Dlp0hNs7.js";import"./resolveDefaultProps-CihUTLhq.js";import"./get-DkFe6FfX.js";import"./axisSelectors-_Vyk1mmq.js";import"./redux-toolkit.esm-DZyS0Lr6.js";import"./index-BAEVwyXN.js";import"./index-PxkqdKd3.js";import"./polarAxisSelectors-BTopoysG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CuWI-LPT.js";import"./index-_cYtadyh.js";import"./renderedTicksSlice-67Voeft4.js";import"./index-BA_V5-FP.js";import"./fillDefinitions-B1fP5j6n.js";import"./CartesianChart-BOKfX9HA.js";import"./chartDataContext-Cw639oKW.js";import"./CategoricalChart-DtKeds1M.js";import"./CartesianAxis-C2NzBTI_.js";import"./tags-1ets24TJ.js";import"./Layer-Bdq-vJFd.js";import"./Text-BT0ZFNGA.js";import"./ZIndexLayer-DdbU7yhm.js";import"./Label-CZvAgb7-.js";import"./types-DeALNHLN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CV-PDJU9.js";import"./symbol-CkIbqGTB.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-rGCVchZp.js";import"./Curve-o8h9uAG7.js";import"./step-CBFZxUxs.js";import"./useAnimationId-DSlwhIlk.js";import"./dataEntryStyles-sjWgDQU3.js";import"./ActivePoints-B0pBxpcQ.js";import"./Dot-N9uOT-dQ.js";import"./activeStyles-CnGsf2vd.js";import"./ErrorBarContext-B-R0yttX.js";import"./SetGraphicalItem-BQTJysrc.js";import"./ActiveShapeUtils-C3MK-2tG.js";import"./useEffectiveDataKey-D3QgqKrQ.js";import"./Cross-CvZ6k83v.js";import"./Rectangle-BTvEguaH.js";import"./util-Dxo8gN5i.js";import"./Sector-BqOlezVX.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{e as ToggleBetweenDataKeys,Et as __namedExportsOrder,Ct as default};
