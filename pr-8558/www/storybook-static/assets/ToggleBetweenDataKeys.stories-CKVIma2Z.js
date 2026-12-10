import{r as p,R as t}from"./iframe-CIMp-HkY.js";import{L as m}from"./LineChart-BO8bEfb6.js";import{R as s}from"./zIndexSlice-DISLQLAT.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-FQm4EU3m.js";import{X as d}from"./XAxis-CUO0oaUe.js";import{Y as y}from"./YAxis-aRd3xXhL.js";import{L as u}from"./Legend-DQErxDCh.js";import{L as h}from"./Line-Ste2fdZ2.js";import{T as g}from"./Tooltip-A_wkPKa3.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C-giC2GA.js";import"./resolveDefaultProps-Cpm5A8Sb.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DjBr709o.js";import"./redux-toolkit.esm-DVOp4FvO.js";import"./index-DpdqKBfb.js";import"./index-CJ-ZEkC-.js";import"./polarAxisSelectors-BNpkcZiG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D6CngCdM.js";import"./index-C0IyieNe.js";import"./renderedTicksSlice-BphhEPPG.js";import"./index-BHKxwkSS.js";import"./fillDefinitions-DORMw-eX.js";import"./CartesianChart-DqNMRKDi.js";import"./chartDataContext-D1_G-USB.js";import"./CategoricalChart-DPVj83AT.js";import"./CartesianAxis-CchmnNnQ.js";import"./tags-1ets24TJ.js";import"./Layer-DeG15ZTs.js";import"./Text-BDjBHG4o.js";import"./ZIndexLayer-5rt-DVi2.js";import"./Label-DpDWA95M.js";import"./types-C1JrZNsU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-D63v5HWL.js";import"./symbol-CM6Ymgnb.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-BjhCCgU5.js";import"./Curve-ZRu7ax33.js";import"./step-9xB8hErs.js";import"./useAnimationId-BfDw3FAi.js";import"./dataEntryStyles-BPNoRycV.js";import"./ActivePoints-BMl_D1cr.js";import"./Dot-DmE4tN1b.js";import"./activeStyles-D58RloD1.js";import"./ErrorBarContext-U9MIu6FQ.js";import"./SetGraphicalItem-D9Z8e6Mf.js";import"./ActiveShapeUtils-CNJGne9Z.js";import"./useEffectiveDataKey-FOpjEjCM.js";import"./Cross-DNwbz3Dh.js";import"./Rectangle-Dk7nBQom.js";import"./util-Dxo8gN5i.js";import"./Sector-BqRVobsU.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
