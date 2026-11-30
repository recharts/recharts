import{r as p,R as t}from"./iframe-CyvoaI2f.js";import{L as n}from"./LineChart-Cqy2Pp45.js";import{R as s}from"./zIndexSlice-CGdKvN4K.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DGuf_pxJ.js";import{X as d}from"./XAxis-O1fRNMI6.js";import{Y as y}from"./YAxis-vhqD3-qA.js";import{L as u}from"./Legend-lRO9KLaH.js";import{L as h}from"./Line-Zkx-cl-1.js";import{T as g}from"./Tooltip-Djw0U10_.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Ivm-EEpG.js";import"./resolveDefaultProps-B3P8KgWf.js";import"./get-CjriyByo.js";import"./axisSelectors-BEIGaEfo.js";import"./redux-toolkit.esm-BqO2-zUB.js";import"./index-DbPkahKc.js";import"./index-CEkrjN3B.js";import"./polarAxisSelectors-BngJLi7e.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CnODAJH8.js";import"./index-DkLM7zWQ.js";import"./index-CQdWwqEM.js";import"./renderedTicksSlice-DBzrDIdk.js";import"./index-BH-KSbeg.js";import"./fillDefinitions-2Zv1ZAWC.js";import"./CartesianChart-Blj9tGXq.js";import"./chartDataContext-DFHOgXkE.js";import"./CategoricalChart-C9EtXMgw.js";import"./CartesianAxis-_1UlOf_k.js";import"./Layer-CYobZGeM.js";import"./Text-C43DqgnQ.js";import"./ZIndexLayer-C9S8FOQB.js";import"./Label-CkoehWAX.js";import"./types-BBMl7UTi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-DkFMCqQM.js";import"./symbol-DiVMVHG8.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BLwZu9Pi.js";import"./uniqBy-CXaoZRw4.js";import"./iteratee-CFhSzKlO.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-COXdcGAE.js";import"./Curve-DMVxi_K9.js";import"./step-9SMXsRB3.js";import"./dataEntryStyles-BFDD8TpH.js";import"./ActivePoints-Bm7v5H0r.js";import"./Dot-MpT8XidL.js";import"./activeStyles-zCSCKdVv.js";import"./useAnimationId-B-7ZAcIp.js";import"./ErrorBarContext-DbtUG1lq.js";import"./SetGraphicalItem-gL808_3Y.js";import"./ActiveShapeUtils-BJVSDH9z.js";import"./useEffectiveDataKey-RWOyBAqL.js";import"./Cross-BDyYUXpo.js";import"./Rectangle-BKpTv3U4.js";import"./util-Dxo8gN5i.js";import"./Sector-CtIiAnux.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
