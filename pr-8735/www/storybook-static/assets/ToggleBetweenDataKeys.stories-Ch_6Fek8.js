import{r as p,R as t}from"./iframe-CZw24FHI.js";import{L as m}from"./LineChart-DNpm2wQi.js";import{R as s}from"./zIndexSlice-XrH-dXno.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CioXwHPg.js";import{X as d}from"./XAxis-6qoDNZOt.js";import{Y as y}from"./YAxis-Bdm2MZFd.js";import{L as u}from"./Legend-BKdy1Wwq.js";import{L as h}from"./Line-DIsVEjoP.js";import{T as g}from"./Tooltip-CtWK-2TZ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BrsU9Twb.js";import"./resolveDefaultProps-DBaByzMn.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CvXWEn0M.js";import"./redux-toolkit.esm-BfB1iGZR.js";import"./index-Ue7oBKAk.js";import"./index-B-NX6mDl.js";import"./polarAxisSelectors-Cj_VvEw-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BmjiEoSP.js";import"./index-C7YNfX2A.js";import"./renderedTicksSlice-BH6NXx1k.js";import"./index-BsfRgsS_.js";import"./fillDefinitions-BOli4YNQ.js";import"./CartesianChart-DQdrpOiH.js";import"./chartDataContext-BntEDVTD.js";import"./CategoricalChart-r7zqt1rl.js";import"./CartesianAxis-itjzTfDX.js";import"./tags-1ets24TJ.js";import"./Layer-YJyryjEz.js";import"./Text-C7yl8wxw.js";import"./ZIndexLayer-DdXFDX3M.js";import"./Label-DkgoR_VZ.js";import"./types-QLboTdYP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-C4EGKqpQ.js";import"./symbol-kB3GLO4y.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-oBzG51YN.js";import"./dataEntryStyles-Cm9mnguI.js";import"./Curve-CJsqYt4S.js";import"./step-B11s0tAj.js";import"./useAnimationId-Dne7x5-N.js";import"./ActivePoints-D8sjUfJS.js";import"./Dot-BFcuYJTL.js";import"./activeStyles-VtPW1Sgf.js";import"./ErrorBarContext-CPUMO87I.js";import"./SetGraphicalItem-Ca5nEhTB.js";import"./ActiveShapeUtils-CPSFQnvL.js";import"./useEffectiveDataKey-C2bRTWZY.js";import"./Cross-C4RsZBNP.js";import"./Rectangle-BHFsA3g9.js";import"./util-Dxo8gN5i.js";import"./Sector-lwJtmQ36.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
