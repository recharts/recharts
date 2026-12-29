import{r as p,R as t}from"./iframe-CE30wJkH.js";import{L as n}from"./LineChart-CmoZubOr.js";import{R as s}from"./zIndexSlice-CuoRFupd.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CF1lReHi.js";import{X as d}from"./XAxis-BStF43uH.js";import{Y as y}from"./YAxis-yheFwncj.js";import{L as u}from"./Legend-BI0UetR0.js";import{L as h}from"./Line-h9mb_n_i.js";import{T as g}from"./Tooltip-DHxVumF0.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Y5_v8o-6.js";import"./resolveDefaultProps-qTH-B0FL.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Cx7lOYIG.js";import"./redux-toolkit.esm-B2dMqkwe.js";import"./index-np7ec9ju.js";import"./index-B73d7Wj-.js";import"./viewport-DQWU9V8a.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DLGM_gSZ.js";import"./index--Yj5DNTS.js";import"./renderedTicksSlice-BWWWEA0b.js";import"./index-DandOPiY.js";import"./fillDefinitions-DlaXsMHM.js";import"./CartesianChart-DzY6zlLF.js";import"./chartDataContext-XJoGnfiO.js";import"./CategoricalChart-DfTtwx5j.js";import"./getTicks-BfTHXF8L.js";import"./Text-hbQ1VhZ5.js";import"./ZIndexLayer-PUvnz1eC.js";import"./CartesianAxis-sSt89M5M.js";import"./tags-1ets24TJ.js";import"./Layer-BhrmgyQm.js";import"./Label-Dluf6l4j.js";import"./types-cMXtuxtn.js";import"./zoomAnimationRegistry-DmndC3QA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-Mfjcyrc2.js";import"./symbol-DBs44IHy.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-DsQuXdIw.js";import"./step-BMAIcd8O.js";import"./useAnimationId-lZQrHqcO.js";import"./dataEntryStyles-C0yoUv24.js";import"./ActivePoints-TsXLBYdZ.js";import"./Dot-Dv1IfH8l.js";import"./activeStyles-D8o_A5o8.js";import"./ErrorBarContext-B6hxXpUJ.js";import"./SetGraphicalItem-Ds5jCRUz.js";import"./useIsDotOffScreen-W8rs5cC8.js";import"./ActiveShapeUtils-BIv2KQd5.js";import"./useEffectiveDataKey-BP8LuezO.js";import"./Cross-rYw1FH8L.js";import"./Rectangle-CetDW_1Z.js";import"./util-Dxo8gN5i.js";import"./Sector-T-RpBRH1.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,xt as __namedExportsOrder,wt as default};
