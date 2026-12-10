import{r as p,R as t}from"./iframe-BPOODgmz.js";import{L as m}from"./LineChart-C7bUzXOp.js";import{R as s}from"./zIndexSlice-BlYt9eHn.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DLY10QWc.js";import{X as d}from"./XAxis-DEjPRR1-.js";import{Y as y}from"./YAxis-CrP2vB6S.js";import{L as u}from"./Legend-BU_vyfeZ.js";import{L as h}from"./Line-DrRdG4oM.js";import{T as g}from"./Tooltip-B1GUXuDL.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CRNjvPSG.js";import"./resolveDefaultProps-DgtMOLgs.js";import"./get-DkFe6FfX.js";import"./axisSelectors-HZ_H9aZJ.js";import"./redux-toolkit.esm-PtC5G1W2.js";import"./index-CvfDOQqi.js";import"./index-BG7qf0rN.js";import"./polarAxisSelectors-BHoyvu3A.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-JXsaBE65.js";import"./index-Bohx0_Gj.js";import"./renderedTicksSlice-9NmmlWYl.js";import"./index-CCpYP29O.js";import"./fillDefinitions-BkkzVkIJ.js";import"./CartesianChart-NijyUw9T.js";import"./chartDataContext-DCEmbElA.js";import"./CategoricalChart-Bp-QrdOv.js";import"./CartesianAxis-CT_tH4qL.js";import"./tags-1ets24TJ.js";import"./Layer-B_DbbFgu.js";import"./Text-BDg7HTaG.js";import"./ZIndexLayer-3ASnIYHI.js";import"./Label-RKE626_T.js";import"./types-D97O8a1d.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-B0KwUFPV.js";import"./symbol-CicmnZtq.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-CBQZjdc0.js";import"./Curve-CVP3CIMx.js";import"./step-DEOROrT5.js";import"./useAnimationId-BsQT93zi.js";import"./dataEntryStyles-Se6dqWQx.js";import"./ActivePoints-CFPaw9Lv.js";import"./Dot-DhFxkLtL.js";import"./activeStyles-BInjQJAw.js";import"./ErrorBarContext-183pUUqT.js";import"./SetGraphicalItem-SAXtzAhm.js";import"./ActiveShapeUtils-DcGWRvK0.js";import"./useEffectiveDataKey-C2U8LwSW.js";import"./Cross-CcUBj9UC.js";import"./Rectangle-CCtlPLyq.js";import"./util-Dxo8gN5i.js";import"./Sector-BiWPz2g6.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
