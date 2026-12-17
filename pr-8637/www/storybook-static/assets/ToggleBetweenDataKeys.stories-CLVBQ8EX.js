import{r as p,R as t}from"./iframe-DKfWmdvi.js";import{L as m}from"./LineChart-BYqHri5P.js";import{R as s}from"./zIndexSlice-CUnOPIRJ.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-wMtbvKA7.js";import{X as d}from"./XAxis-BvkJAfc3.js";import{Y as y}from"./YAxis-CjiGBGGD.js";import{L as u}from"./Legend-BLXMrb4p.js";import{L as h}from"./Line-CI4dgESP.js";import{T as g}from"./Tooltip-DjW94udG.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-oqs0oavw.js";import"./resolveDefaultProps-CFn7k3XP.js";import"./get-DkFe6FfX.js";import"./axisSelectors-C4CzJMJd.js";import"./redux-toolkit.esm-C5UdRQZV.js";import"./index-ZcXpjde9.js";import"./index-I412K3th.js";import"./polarAxisSelectors-Da2PlsFL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CE7KIYsb.js";import"./index-C63ad0el.js";import"./renderedTicksSlice-mH_Zw1GV.js";import"./index-rCATuMua.js";import"./fillDefinitions-CsyY_oWS.js";import"./CartesianChart-J913Km0a.js";import"./chartDataContext-BhQBiokU.js";import"./CategoricalChart-tBHSxtRi.js";import"./CartesianAxis-DtKFrelA.js";import"./tags-1ets24TJ.js";import"./Layer-C6bs_452.js";import"./Text-BwZhCItz.js";import"./ZIndexLayer-MTGwGPCS.js";import"./Label-D1XJ3xSM.js";import"./types-Cgzs9cHB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-C1S2L5Mr.js";import"./symbol-tV7NdfiL.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getMaxDotSize-CR1lofSn.js";import"./dataEntryStyles-CR5HIZll.js";import"./Curve-DqzSm646.js";import"./step-CQp5LIta.js";import"./useAnimationId-B6Q34_4G.js";import"./ActivePoints-B86yFLkm.js";import"./Dot-BS0eHM4I.js";import"./activeStyles-DW24g7M-.js";import"./ErrorBarContext-1Qh_3AfZ.js";import"./SetGraphicalItem-BQ-reODA.js";import"./ActiveShapeUtils-BU1RAlvM.js";import"./useEffectiveDataKey-CCQv9qAq.js";import"./Cross-Bq-HDaC2.js";import"./Rectangle-9D7JmBif.js";import"./util-Dxo8gN5i.js";import"./Sector-BWOjGiik.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
