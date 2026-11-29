import{r as p,R as t}from"./iframe-CO3UCSAc.js";import{L as n}from"./LineChart-BQZH5xeP.js";import{R as s}from"./zIndexSlice-d6pTsHzp.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-C18Ocku-.js";import{X as d}from"./XAxis-DXZMGDyx.js";import{Y as y}from"./YAxis-Oxe6mgJu.js";import{L as u}from"./Legend-COgU7f23.js";import{L as h}from"./Line-DAu7-Dft.js";import{T as g}from"./Tooltip-CHPbwDLV.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CE8GNbIV.js";import"./resolveDefaultProps-CM3ZDzuK.js";import"./get-CjriyByo.js";import"./axisSelectors-CuuzA6sc.js";import"./redux-toolkit.esm-C-Puf2OE.js";import"./index-BEKGBnKF.js";import"./index-DuNkki4X.js";import"./polarAxisSelectors-BZzT8Pvg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-wtMlVfUj.js";import"./index-BfD2oU_C.js";import"./index-D4QkNt6n.js";import"./renderedTicksSlice-Br1wHPHE.js";import"./index-Da_L_DUA.js";import"./fillDefinitions-X7wLCVrW.js";import"./CartesianChart-BpLXo0Nw.js";import"./chartDataContext-Be6nBYjg.js";import"./CategoricalChart-y-juOPtK.js";import"./CartesianAxis-RDrxPGgg.js";import"./Layer-BBXpV0x3.js";import"./Text-C-CTzMyY.js";import"./ZIndexLayer-B-kJykiW.js";import"./Label-BAdXAjJe.js";import"./types-hONSiQOL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-BBdcxskV.js";import"./symbol-BGF8vDse.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BUtWuqlG.js";import"./uniqBy-D56pMTX8.js";import"./iteratee-DEinXVXM.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BXbJvv-o.js";import"./Curve-Cpzo8JtF.js";import"./step-BJ9sisGC.js";import"./dataEntryStyles-BjzduAmI.js";import"./ActivePoints-uR3lTmc9.js";import"./Dot-flVmehON.js";import"./activeStyles-BJlQaeO2.js";import"./useAnimationId-B-UBeroE.js";import"./ErrorBarContext-Dggu6d8P.js";import"./SetGraphicalItem-DUS8Q7p8.js";import"./ActiveShapeUtils-CEPZ9GUj.js";import"./useEffectiveDataKey-ClEGG6tV.js";import"./Cross-bwfq32Mi.js";import"./Rectangle-D0oMNXo4.js";import"./util-Dxo8gN5i.js";import"./Sector-DZJ03wV6.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
