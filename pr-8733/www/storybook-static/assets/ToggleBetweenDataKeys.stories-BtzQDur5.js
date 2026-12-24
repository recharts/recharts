import{r as p,R as t}from"./iframe-CzmI0hLl.js";import{L as m}from"./LineChart-BIGVVJrA.js";import{R as s}from"./zIndexSlice-COq5pk6f.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DQ9ss7og.js";import{X as d}from"./XAxis-MSkpW47S.js";import{Y as y}from"./YAxis-D7GSPUuq.js";import{L as u}from"./Legend-CIRHe7g3.js";import{L as h}from"./Line-BsXgGufU.js";import{T as g}from"./Tooltip-BT0Vuo_W.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-0n_o8D1v.js";import"./resolveDefaultProps-BaC_RIul.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DA_aVUGn.js";import"./redux-toolkit.esm-Dnk-fqd6.js";import"./index-B-QVIPsH.js";import"./index-CV_Cz3tU.js";import"./polarAxisSelectors-BWnwIHC4.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CQXSC00-.js";import"./index-DBJSZKM-.js";import"./renderedTicksSlice-CHnEVdcs.js";import"./index-Dj21xzkz.js";import"./fillDefinitions-BJxX2P5e.js";import"./CartesianChart-DHHiTk_R.js";import"./chartDataContext-BrdFErJC.js";import"./CategoricalChart-DjvtaV_d.js";import"./CartesianAxis-Cx7BlOcp.js";import"./tags-1ets24TJ.js";import"./Layer-CxIEpyy9.js";import"./Text-BrJK9Aje.js";import"./ZIndexLayer-e8a_sAuO.js";import"./Label-B0JbmJru.js";import"./types-yhQaf32_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-B_G0pLlY.js";import"./symbol-DSfAHxrw.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-CySylA-N.js";import"./dataEntryStyles-CvVwwJEj.js";import"./Curve-Ax-wbDja.js";import"./step-CAXZpKKJ.js";import"./useAnimationId-D4wn6DqC.js";import"./ActivePoints-Dn9TCc-q.js";import"./Dot-BTV5YnyI.js";import"./activeStyles-CPMEiR1t.js";import"./ErrorBarContext-1TMR3c6G.js";import"./SetGraphicalItem-DOy-i4yY.js";import"./ActiveShapeUtils-DHd361Qc.js";import"./useEffectiveDataKey-DuAQYPTp.js";import"./Cross-CfeiecN5.js";import"./Rectangle-DlW5lTZ4.js";import"./util-Dxo8gN5i.js";import"./Sector-CeMhPqvR.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
