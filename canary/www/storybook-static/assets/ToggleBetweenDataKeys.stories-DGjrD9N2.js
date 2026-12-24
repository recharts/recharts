import{r as p,R as t}from"./iframe-BDaJQbzg.js";import{L as m}from"./LineChart-CgHgbQQn.js";import{R as s}from"./zIndexSlice-BESaN0Wl.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DpRpEi-7.js";import{X as d}from"./XAxis-Vm4hOBPJ.js";import{Y as y}from"./YAxis-D0KkJFmB.js";import{L as u}from"./Legend-BJAVazvr.js";import{L as h}from"./Line-DIAxnDra.js";import{T as g}from"./Tooltip-DYH9GNhD.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CM76ZKaP.js";import"./resolveDefaultProps-DsMt8h5L.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CrwAckcy.js";import"./redux-toolkit.esm-yj5FGjyZ.js";import"./index-C86PXW_2.js";import"./index-N6-2Qq3v.js";import"./polarAxisSelectors-DOgS2uw_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-ChYsRLuH.js";import"./index-CIyZXlh-.js";import"./renderedTicksSlice-BAROkk03.js";import"./index-C-bj8sAu.js";import"./fillDefinitions-l4DqFYCz.js";import"./CartesianChart-D_scADem.js";import"./chartDataContext-uyUQ4toT.js";import"./CategoricalChart-DYrpxO3e.js";import"./CartesianAxis-CPjMqEC4.js";import"./tags-1ets24TJ.js";import"./Layer-oqrtvsn_.js";import"./Text-B4y-bwRz.js";import"./ZIndexLayer-DN7Sc_Pm.js";import"./Label-Dtc9rYB1.js";import"./types-BX7ln3AB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-B-YSkEr8.js";import"./symbol-r5WrVDZr.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-Co6lnRez.js";import"./dataEntryStyles-CkaJlbHQ.js";import"./Curve-tz04dRlQ.js";import"./step-CO4fJMXH.js";import"./useAnimationId-BeiQbVI8.js";import"./ActivePoints-CNUN-jab.js";import"./Dot-DLaIx6Yd.js";import"./activeStyles-05vtQ2V_.js";import"./ErrorBarContext-C5Mfx0KN.js";import"./SetGraphicalItem-B1CdWaVo.js";import"./ActiveShapeUtils-CBP-piFr.js";import"./useEffectiveDataKey-EK6TGVgM.js";import"./Cross-DdMueznt.js";import"./Rectangle-Wm8wFCRf.js";import"./util-Dxo8gN5i.js";import"./Sector-Y3fdhDrB.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
