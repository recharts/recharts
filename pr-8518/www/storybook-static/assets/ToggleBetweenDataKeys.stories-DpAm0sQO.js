import{r as p,R as t}from"./iframe-E2wcIDtR.js";import{L as n}from"./LineChart-DFAeJEs1.js";import{R as s}from"./zIndexSlice-BbCuaMJ2.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-ClFKRq_0.js";import{X as d}from"./XAxis-BACCkBRE.js";import{Y as y}from"./YAxis-DB9HqXLt.js";import{L as u}from"./Legend-BomoSgbZ.js";import{L as h}from"./Line-DXB_uvLx.js";import{T as g}from"./Tooltip-DActK4Px.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bqaff60J.js";import"./resolveDefaultProps-CQWiHgeL.js";import"./get-cmkoey9f.js";import"./axisSelectors-1_VXAR5r.js";import"./redux-toolkit.esm-JYS2LPTP.js";import"./index-DFaZdhyt.js";import"./index-hXWgREqP.js";import"./polarAxisSelectors-CLKv90AN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DBTdbjfD.js";import"./index-BtXmyFse.js";import"./index-BqyOvZtk.js";import"./renderedTicksSlice-C9iZYB8o.js";import"./index-NlhXn3Cm.js";import"./fillDefinitions-Cxe_LDcY.js";import"./CartesianChart-CG6C3Nm0.js";import"./chartDataContext-CZj1s5cg.js";import"./CategoricalChart-CzY63iWh.js";import"./CartesianAxis-opLehof3.js";import"./Layer-C0YkVr4L.js";import"./Text-B5hhXUlk.js";import"./ZIndexLayer-DiT_7wTz.js";import"./Label-CrkP2NEu.js";import"./types-CNtmp2K0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BSa62ojo.js";import"./symbol-9xdGTtdD.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-RgFq3-Au.js";import"./uniqBy-BQ6R7vPR.js";import"./iteratee-CNpaHrQ4.js";import"./isArguments-_9Z2AqP1.js";import"./getRadiusAndStrokeWidthFromDot-CBZZA28J.js";import"./Curve-BO6ohFie.js";import"./step-DXBlY-sp.js";import"./useZoomAwareAnimation-CMbPFI3N.js";import"./useAnimationId-MJu2JxDZ.js";import"./dataEntryStyles-SUklJBkP.js";import"./ActivePoints-B3JxMZDK.js";import"./Dot-sEMW3_UL.js";import"./activeStyles-VIZpZPiM.js";import"./ErrorBarContext-CFM-pUjM.js";import"./SetGraphicalItem-DSZwGaxw.js";import"./ActiveShapeUtils-Cv1y-IwC.js";import"./useEffectiveDataKey-CMKfSmKy.js";import"./Cross-2lZEe9ip.js";import"./Rectangle-D564Dzhv.js";import"./util-Dxo8gN5i.js";import"./Sector-Cdb82rh7.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
