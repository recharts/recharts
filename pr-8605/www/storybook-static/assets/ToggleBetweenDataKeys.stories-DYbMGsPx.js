import{r as p,R as t}from"./iframe-BAilciex.js";import{L as m}from"./LineChart-DyF6Mq1O.js";import{R as s}from"./zIndexSlice-DagSSiT-.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DeVS4vwm.js";import{X as d}from"./XAxis-B9WkwPLf.js";import{Y as y}from"./YAxis-dELoDLNe.js";import{L as u}from"./Legend-B3h_5KN6.js";import{L as h}from"./Line-Pv8ThPMI.js";import{T as g}from"./Tooltip-DxzykrTA.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Ch2bY16d.js";import"./resolveDefaultProps-4_A0BeTs.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BIMdhP6o.js";import"./redux-toolkit.esm-BbFboiwb.js";import"./index-BTpHZZHI.js";import"./index-rt_BXmUi.js";import"./polarAxisSelectors-BWVFm6Y9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-rj494WGw.js";import"./index-2do9ICXy.js";import"./renderedTicksSlice-ZsSqWkMc.js";import"./index-B6N9NHmq.js";import"./fillDefinitions-GKwOxyJa.js";import"./CartesianChart-CnP5fDJA.js";import"./chartDataContext-BaZsxMlW.js";import"./CategoricalChart-DBX4V5HS.js";import"./CartesianAxis-BWU9TioS.js";import"./tags-1ets24TJ.js";import"./Layer-h2utceO2.js";import"./Text-BAL9Oa3Y.js";import"./ZIndexLayer-B31eQkBx.js";import"./Label-BRWGHm4N.js";import"./types-C_jzl5sl.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BqWtxczl.js";import"./symbol-BCMnP-XD.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-CanULvsb.js";import"./Curve-DNcl_wEa.js";import"./step-DWSQNUIm.js";import"./useAnimationId-u3kBmndQ.js";import"./dataEntryStyles-C8M6KYbM.js";import"./ActivePoints-6Q9NbKdw.js";import"./Dot-Dp9tC8bv.js";import"./activeStyles-C2AfbbZK.js";import"./ErrorBarContext-Dmj3H5P6.js";import"./SetGraphicalItem-B3JqC3t7.js";import"./ActiveShapeUtils-TL72HLVZ.js";import"./useEffectiveDataKey-Clr8vJ8w.js";import"./Cross-Ck6Jp5Rx.js";import"./Rectangle-D8REsg1a.js";import"./util-Dxo8gN5i.js";import"./Sector-BN4r0qzp.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
